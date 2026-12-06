# Kirk Dev

个人开发者主页与开源作品集官网 · **[kirkdev.cn](https://kirkdev.cn)**

你好，我是 **Kirk**，一名关注 **AI 工具与原生效率应用** 的独立开发者。

我喜欢把日常高频痛点打磨成轻量、克制、顺手的小工具——坚持**本地优先、最小权限、零追踪**，涵盖 Chrome 浏览器扩展、原生 macOS 应用、CLI 工具、Agent Skill 以及共享 Swift Package。

## 开源作品

| 项目 | 类型 | 简介 | 仓库 |
| :--- | :--- | :--- | :--- |
| **Google AI Hub** | Chrome 插件 | Google AI 全档位权益与用量汇总看板（可选配套 macOS 菜单栏 App 与 AGY 插件），纯本地运行、零凭据上传 | [kirktools/google-ai-hub](https://github.com/kirktools/google-ai-hub) |
| **Screenshot** | macOS 应用 | 原生 Mac 截图、滚动长图、GIF 录制、原位标注与本机 OCR | [kirktools/screenshot](https://github.com/kirktools/screenshot) |
| **Hotkey** | macOS 应用 | 原生菜单栏全局快捷键与应用切换工具，支持划词翻译等原生插件 | [kirktools/hotkey](https://github.com/kirktools/hotkey) |
| **Clipboard** | macOS 应用 | 原生菜单栏剪贴板历史与长期收藏工具，键盘优先、自动跳过敏感内容 | [kirktools/clipboard](https://github.com/kirktools/clipboard) |
| **gemini-web-skill** | Agent Skill | 复用已登录 Chrome 驱动 Gemini 网页版文生图、多轮改图与 Veo 视频生成并原图归档 | [kirktools/gemini-web-skill](https://github.com/kirktools/gemini-web-skill) |
| **certup** | CLI 工具 | 轻量、无侵入、可回滚的 Linux 服务器 HTTPS 证书与 Nginx 站点自动化 CLI | [kirktools/certup](https://github.com/kirktools/certup) |
| **KirkLogging** | Swift Package | 面向 macOS 14+ 的强脱敏本机结构化诊断日志包 | [kirktools/pkg-logging](https://github.com/kirktools/pkg-logging) |
| **KirkTranslation** | Swift Package | 面向 macOS 的共享翻译引擎与双语联动 SwiftUI 组件 | [kirktools/pkg-translation](https://github.com/kirktools/pkg-translation) |

## 站点特性

- 支持 **简体中文 / English** 双语静态路由（`/` 与 `/en`）
- 支持 **深色 / 浅色** 主题切换（默认跟随系统）
- 同时作为各项目的官方介绍页与独立隐私政策承载页（`/projects/<slug>/privacy`）
- **纯静态零追踪**：无第三方统计脚本、无多余云端依赖，本地配置与发布产物全部隔离在 `.local/`

## 常用命令

```bash
pnpm dev        # 本地开发预览（http://localhost:4321）
pnpm build      # 构建纯静态产物（输出至 dist/）
pnpm preview    # 预览构建产物
pnpm release    # 确认发版：更新版本号、打 tag 并推送触发 GitHub Release 产物归档（支持 --dry-run）
pnpm run deploy # 交互式部署至 ECS：默认拉取最新 GitHub Release 产物、SHA256 校验并确认 (y/N) 后上线验收
pnpm https add  # 为域名在 ECS 上一键配置 Nginx HTTPS、申请 Certbot 证书并校验自动续期
```

---

<sub>完整开发、内容维护、ECS 首次接入与回滚说明请见 [docs/MAINTENANCE.md](docs/MAINTENANCE.md) 与 [docs/DEPLOY.md](docs/DEPLOY.md)。</sub>
