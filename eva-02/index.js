/**
 * Host half of the EVA-02 theme bundle: "Apostle detected".
 *
 * In the anime, Pattern Blue is announced when an Angel shows up. Here a defect is the
 * Angel: a failing test, a broken build, a crash in a command the agent ran — or one the
 * agent found by reading code and reports itself. This plugin only derives state from the
 * committed session log and exposes one tool; it never touches the UI, the model's view,
 * or any other plugin's data.
 *
 *  - `eva02Angels` projection: folds `tool/call` / `tool/result` events into "the last
 *    defect found" (rules in detect.mjs). The web client reads it through the standard
 *    `useProjection` prop and raises the alert, so the state survives reload and replay.
 *  - `nerv_report` tool: the agent's explicit report, for defects that no command output
 *    announces. Its arguments travel as an ordinary `tool/call` event, so the same fold
 *    handles it and nothing else needs a side channel.
 *
 * The tool definition is written out by hand, in the exact shape `defineTool` produces
 * (parameters as JSON Schema, the same argument checks and messages). A bundle that is
 * linked from a workspace resolves modules from its real location, where the Harness
 * packages are not reachable, so this file imports nothing but its own module.
 */
import { fold, initialState, stateSchema, viewSchema } from './detect.mjs'

/** Cordis plugin name. */
export const name = 'eva02-angels'
/** Both services are the plugin's whole purpose; without either the fiber stays pending. */
export const inject = ['sessionProjections', 'tools']

/** State and view schemas live in detect.mjs beside the fold: plain validators with a
 * `parse` method, which is all the projection registry calls. */

const REPORT_TITLE_LIMIT = 120
const REPORT_KINDS = ['bug', 'fixed']

/** Checks the report's arguments the way `defineTool` would; @returns the violations. */
function reportViolations(args) {
  const out = []
  if (args === null || typeof args !== 'object' || Array.isArray(args)) return ['invalid arguments: expected an object']
  if (typeof args.title !== 'string' || args.title === '') out.push('invalid arguments: missing required property "title"')
  if (args.kind !== undefined && !REPORT_KINDS.includes(args.kind)) {
    out.push('invalid arguments: "kind" must be one of [' + REPORT_KINDS.map((k) => '"' + k + '"').join(',') + ']')
  }
  for (const key of ['title', 'detail']) {
    if (args[key] !== undefined && typeof args[key] !== 'string') out.push('invalid arguments: "' + key + '" must be a string')
  }
  return out
}

/** The agent-facing report tool, in the shape `defineTool` returns. Its call is the event; `execute` only acknowledges. */
const nervReportTool = {
  name: 'nerv_report',
  description:
    'Report a defect you have confirmed — a bug, a failing test, a broken build — so the user gets an ' +
    'on-screen "Apostle detected" alert, or announce that a reported one is fixed. ' +
    'Call it once per distinct defect, only once you are sure it is real; a command whose failure is ' +
    'already in its output raises the alert by itself.',
  parameters: {
    type: 'object',
    properties: {
      kind: {
        type: 'string',
        description: '"bug" for a confirmed defect; "fixed" when a defect reported earlier is resolved.',
        enum: [...REPORT_KINDS],
      },
      title: {
        type: 'string',
        description: 'One line naming the defect: file, function or test, and what is wrong. At most 120 characters.',
      },
      detail: {
        type: 'string',
        description: 'Optional: how it shows up and where it was found.',
      },
    },
    required: ['title'],
  },
  output: {
    schema: { type: 'string' },
    render: (_args, value) => [{ type: 'text', text: value }],
  },
  async execute(args) {
    const violations = reportViolations(args)
    if (violations.length > 0) throw new Error(violations.join('; '))
    return 'NERV: ' + (args.kind === 'fixed' ? '戰果確認 · ' : '報告受領 · ') + String(args.title).slice(0, REPORT_TITLE_LIMIT)
  },
}

/**
 * Register the projection unit and the report tool.
 * @param ctx - Plugin context carrying the projection registry and the tool registry.
 * @returns When the plugin is ready.
 */
export async function apply(ctx) {
  await ctx.sessionProjections.register({
    key: 'eva02Angels',
    stateVersion: 1,
    stateSchema,
    init: () => initialState(),
    apply: fold,
    wire: {
      viewSchema,
      view: (state) => ({ last: state.last }),
    },
  })
  ctx.effect(() => ctx.tools.register(nervReportTool), 'eva02: nerv_report tool')
}
