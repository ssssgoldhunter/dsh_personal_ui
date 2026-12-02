# dsh_personal_ui

DSH 定制化 UI 皮肤仓库。

## 目录约定（重要）

以后所有 DSH 定制化 UI 都**开在本仓库根路径下**，每个皮肤一个独立目录：

```
dsh_personal_ui/
├── eva-02/          # EVA-02 明日香主题（当前）
├── <future-theme>/  # 以后的皮肤放这里，同层新增目录即可
└── README.md
```

## eva-02

`@local/eva02-asuka-theme` v10.16.2 — DSH Web 客户端皮肤（EVA-02 明日香配色）。

- 安装位置（本机）：`~/.dsh/profiles/desktop/node_modules/@local/eva02-asuka-theme`
- 接入方式：`package.json` 的 `dsh.bundle.patch` + `dsh.client.inject`（注入 `@deepseek-ai/dsh-client-ui-conversation`）

### 文件结构

| 文件 | 作用 |
| --- | --- |
| `index.js` | 插件入口（cordis 服务） |
| `client.js` | Web 客户端注入脚本（核心样式/交互） |
| `detect.mjs` | UI 结构探测脚本 |
| `cordis.patch.yml` | DSH bundle patch 清单 |
| `icon.svg` | 插件图标 |
| `locale/{zh,en}.json` | 多语言文案 |
| `docs/DETAIL.md` | 主题细节文档 |
| `docs/preview/*.html` | 各面板/状态静态预览页 |
| `docs/preview.svg` | 预览图 |

### 安装到 DSH profile

```bash
# 复制到 profile 的 node_modules 下即可被 dsh 识别
cp -R eva-02 ~/.dsh/profiles/desktop/node_modules/@local/eva02-asuka-theme
# 重启 DSH 生效
```

## 更新流程

修改或新增皮肤 → 在对应目录内更新 → push 到本仓库。仓库即定制 UI 的唯一权威存放路径。
