/**
 * "Apostle detected": turns committed session events into the `eva02Angels` projection state.
 *
 * A defect (the theme's "Apostle") is recognised two ways, both from the durable log:
 *  1. a command that runs code (bash / pwsh / terminal …) returns test, build or crash
 *     output — the automatic path, so nothing depends on the agent remembering anything;
 *  2. the agent calls the `nerv_report` tool — the explicit path, for defects found by
 *     reading code rather than running it.
 *
 * Pure functions only: no imports, no I/O, so the rules are unit-tested outside DSH.
 */

/** Tools whose output is worth reading for failures. Prefix match, case-insensitive. */
const RUNNER_TOOLS = /^(bash|pwsh|powershell|terminal|shell|cmd|zsh)(?:_|$|-)/i

/** One alert at most this often, by the session event's own clock. */
const COOLDOWN_MS = 90000
/** Titles remembered for de-duplication. */
const RECENT_LIMIT = 8
/** Longest tool output inspected, and longest title kept. */
const TEXT_LIMIT = 6000
const TITLE_LIMIT = 140

/** ANSI escape sequences (colours, cursor moves) — test runners use them heavily. */
// eslint-disable-next-line no-control-regex
const ANSI = /\u001b\[[0-9;?]*[ -/]*[@-~]/g

/** A failing line, any of these. Checked per line so that one hit does not leak into the next. */
const POSITIVE = [
  /(^|\D)[1-9]\d*\s+(?:tests?|specs?|cases?)?\s*failed\b/i,
  /(^|\s)(?:FAIL|FAILED|FAILURE)(\s|:|!|$)/,
  /[\u2717\u2716]|\bnot ok\b/,
  /--- FAIL: |\bFAIL\s+[\w./-]+\.(?:test|spec)\b/,
  /\bAssertionError\b|\berror\s+TS\d{3,5}\b|\bSyntaxError\b|\bReferenceError\b/,
  /\bTypeError\b|\bRangeError\b/, // a thrown error names itself; the stack frame is on the next line
  /BUILD (?:FAILED|FAILURE)|\bcompilation (?:failed|error)\b|\bpanic:\s|\bnpm ERR!|\bELIFECYCLE\b/,
  /Traceback \(most recent call last\)/,
  /\bTests? run:\s*\d+,\s*Failures?:\s*[1-9]\d*/i,
  /\b(?:Failures?|Errors?):\s*[1-9]\d*\b[^\n]*\b\d+\s+(?:passed|tests?|total)/i,
]

/** Lines that look like failures but say the opposite, or merely mention a flag. */
const NEGATIVE = [
  /(^|\D)0\s+(?:tests?|specs?|cases?)?\s*failed\b/i,
  /\bno\s+(?:test\s+)?failures?\b|\ball\s+(?:\d+\s+)?tests?\s+passed\b/i,
  /--[a-z-]*(?:fail|error)[a-z-]*/, // build flags such as --fail-fast, --no-error
]

/**
 * Whether one output line reports a failure.
 * @param line - A single line of tool output, already stripped of ANSI codes.
 * @returns True when the line is a positive failure report.
 */
export function isFailureLine(line) {
  if (NEGATIVE.some((re) => re.test(line))) return false
  return POSITIVE.some((re) => re.test(line))
}

/**
 * The text of a tool result message, whatever shape its content takes.
 * @param message - The `tool/result` event's message.
 * @returns Flattened text, capped at TEXT_LIMIT characters.
 */
export function resultText(message) {
  if (!message || typeof message !== 'object') return ''
  const content = message.content
  let text = ''
  if (typeof content === 'string') text = content
  else if (Array.isArray(content)) {
    text = content
      .map((part) => (part && typeof part === 'object' && typeof part.text === 'string' ? part.text : ''))
      .filter(Boolean)
      .join('\n')
  }
  return text.slice(0, TEXT_LIMIT)
}

/**
 * Pick the one line that names the defect.
 * @param text - Cleaned tool output.
 * @returns The first failure line, trimmed to TITLE_LIMIT characters, or null.
 */
export function titleFromText(text) {
  const lines = text.split(/\r?\n/)
  // Prefer a line that carries a name (FAIL … / ✗ … / not ok … / <n> failed), else any failure line.
  const ranked = lines.filter((l) => /(?:FAIL|[\u2717\u2716]|not ok|failed|Error\b)/i.test(l))
  for (const l of ranked) if (isFailureLine(l)) return cleanTitle(l)
  for (const l of lines) if (isFailureLine(l)) return cleanTitle(l)
  return null
}

const cleanTitle = (line) => line.trim().slice(0, TITLE_LIMIT)

/**
 * Automatic detection from a command's result.
 * @param {{ text: string, isError: boolean, reason?: string }} result - What the tool returned.
 * @returns `{ kind, title }` for a defect, or null.
 */
export function angelFromResult(result) {
  const text = String(result.text || '').replace(ANSI, '')
  const title = titleFromText(text)
  if (title) return { kind: 'bug', title }
  // A tool that failed outright without a recognisable line: use the harness's own reason.
  if (result.isError) {
    const reason = String(result.reason || '').replace(ANSI, '').trim()
    // A bare non-zero exit is everyday (grep with no match returns 1): only a reason that
    // says more than an exit code — a timeout, a signal, a limit — counts.
    if (reason && !/exit(?:ed|ing)?\b|non-?zero|status\s*-?\d+\s*$/i.test(reason)) return { kind: 'bug', title: cleanTitle(reason) }
  }
  return null
}

/**
 * Explicit report: the arguments the agent passed to `nerv_report`.
 * @param argsJson - The recorded `tool/call` arguments (a JSON string).
 * @returns `{ kind, title }`, or null when the call is malformed.
 */
export function reportFromCall(argsJson) {
  let args
  try { args = JSON.parse(argsJson) } catch { return null }
  if (!args || typeof args !== 'object') return null
  const title = String(args.title || '').trim()
  if (!title) return null
  const kind = args.kind === 'fixed' ? 'fixed' : 'bug'
  return { kind, title: title.slice(0, TITLE_LIMIT) }
}

/**
 * The projection fold. Returns the same state reference for every event it ignores.
 * @param state - Current projection state.
 * @param event - A committed session event.
 * @returns The next state (or `state` itself when nothing changed).
 */
export function fold(state, event) {
  if (!event || typeof event.type !== 'string' || !event.data || typeof event.data !== 'object') return state
  switch (event.type) {
    case 'tool/call': {
      const callId = event.data.callId
      if (typeof callId !== 'string' || Object.keys(state.calls).length >= 500) return state
      const name = String(event.data.name || '')
      // Only calls we may ever need: keep the state small.
      if (name !== 'nerv_report' && !RUNNER_TOOLS.test(name)) return state
      return {
        ...state,
        calls: { ...state.calls, [callId]: { name, args: String(event.data.arguments || '').slice(0, 2000) } },
      }
    }
    case 'tool/result': {
      const callId = event.data.message && event.data.message.source && event.data.message.source.callId
      if (typeof callId !== 'string' || !Object.hasOwn(state.calls, callId)) return state
      const call = state.calls[callId]
      const calls = Object.fromEntries(Object.entries(state.calls).filter(([id]) => id !== callId))
      const base = { ...state, calls }
      const explicit = call.name === 'nerv_report'
      const found = explicit
        ? reportFromCall(call.args)
        : angelFromResult({ text: resultText(event.data.message), isError: !!event.data.message.isError, reason: event.data.error && event.data.error.reason })
      if (!found) return base
      const time = typeof event.time === 'number' ? event.time : 0
      // The automatic path is rate-limited and de-duplicated; an explicit report is always news.
      if (!explicit) {
        if (state.recent.includes(found.title)) return base
        // Held back by the cooldown: remember it all the same, so a repeat stays quiet.
        if (state.last && time - state.last.time < COOLDOWN_MS) {
          return { ...base, recent: [found.title, ...state.recent].slice(0, RECENT_LIMIT) }
        }
      }
      const id = state.seq + 1
      const recent = found.kind === 'fixed'
        ? state.recent.filter((t) => t !== found.title)
        : [found.title, ...state.recent].slice(0, RECENT_LIMIT)
      return {
        ...base,
        seq: id,
        last: { id, kind: found.kind, title: found.title, tool: call.name, turn: Number(event.data.turn) || 0, time },
        recent,
      }
    }
    case 'turn/end':
      // Results land within their turn, so nothing is pending once the turn closes.
      return Object.keys(state.calls).length ? { ...state, calls: {} } : state
    default:
      return state
  }
}

/** A fresh state, as the projection's `init` returns it. */
export function initialState() {
  return { seq: 0, calls: {}, last: null, recent: [] }
}

/**
 * The projection's schemas. The registry's runtime contract is only a `parse(value)` method:
 * (it validates persisted cache rows and the view a unit returns), so these are plain
 * validators rather than a schema library: the bundle then needs no third-party dependency,
 * which a linked workspace bundle could not resolve from its real location anyway.
 */
const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const hasExactKeys = (v, keys) => isPlainObject(v) && Object.keys(v).length === keys.length && keys.every((k) => Object.hasOwn(v, k))
const isString = (v) => typeof v === 'string'
const ANGEL_KEYS = ['id', 'kind', 'title', 'tool', 'turn', 'time']

/** @returns The value, when it is a defect record or null; throws otherwise. */
function parseAngel(v) {
  if (v === null) return null
  if (!hasExactKeys(v, ANGEL_KEYS)) throw new TypeError('angel: unexpected shape')
  if (!Number.isInteger(v.id) || v.id < 1) throw new TypeError('angel.id must be a positive integer')
  if (!isString(v.kind) || !isString(v.title) || !isString(v.tool)) throw new TypeError('angel: kind, title and tool must be strings')
  if (!Number.isFinite(v.turn) || !Number.isFinite(v.time)) throw new TypeError('angel: turn and time must be finite numbers')
  return v
}

function parseState(v) {
  if (!hasExactKeys(v, ['seq', 'calls', 'last', 'recent'])) throw new TypeError('state: unexpected shape')
  if (!Number.isInteger(v.seq) || v.seq < 0) throw new TypeError('state.seq must be a non-negative integer')
  if (!isPlainObject(v.calls)) throw new TypeError('state.calls must be an object')
  for (const [id, call] of Object.entries(v.calls)) {
    if (!hasExactKeys(call, ['name', 'args']) || !isString(call.name) || !isString(call.args)) throw new TypeError('state.calls.' + id + ': unexpected shape')
  }
  parseAngel(v.last)
  if (!Array.isArray(v.recent) || !v.recent.every(isString)) throw new TypeError('state.recent must be an array of strings')
  return v
}

function parseView(v) {
  if (!hasExactKeys(v, ['last'])) throw new TypeError('view: unexpected shape')
  parseAngel(v.last)
  return v
}

const withSafeParse = (parse) => ({
  parse,
  safeParse: (value) => {
    try { return { success: true, data: parse(value) } } catch (error) { return { success: false, error } }
  },
})

/** State and view schemas for the projection definition. */
export const stateSchema = withSafeParse(parseState)
export const viewSchema = withSafeParse(parseView)

/** Constants, exported for the docs and the tests. */
export const ANGEL_RULES = Object.freeze({ RUNNER_TOOLS, COOLDOWN_MS, RECENT_LIMIT, TEXT_LIMIT, TITLE_LIMIT })
