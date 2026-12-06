# 站点维护与部署指南

本文档记录 `kirkdev.cn`（Astro + TypeScript + Tailwind CSS v4 纯静态站点）的本地开发、内容维护、多语言扩展与部署方式。

## 环境要求与常用命令

- Node.js `>= 22.12.0`
- pnpm `>= 10`

```bash
# 安装依赖
pnpm install

# 启动本地开发服务器（默认 http://localhost:4321）
pnpm dev

# 构建纯静态产物（输出至 dist/）
pnpm build

# 本地预览构建产物
pnpm preview

# 打版本标签并触发 GitHub Release（默认 patch，支持 minor/major/X.Y.Z 与 --dry-run）
pnpm release --dry-run
pnpm release

# 交互式部署至 ECS（默认拉取最新 GitHub Release 产物、SHA256 校验、y/N 确认并验收；也可指定 vX.Y.Z）
pnpm run deploy

# 回退到上一版本（展示版本信息后输入 y 确认）
pnpm run deploy --rollback
```

> `pnpm check` 用于 CI 与改动前后的公开内容隐私自检和产物校验，日常部署时 `pnpm run deploy` 会自动调用，无需手动单独执行。

## 目录结构

```text
kirkdev-site/
├── public/
│   └── favicon.svg                  # 站点图标（项目截图可放至 public/images/projects/）
├── src/
│   ├── config/
│   │   └── site.ts                  # 站点配置（导航、邮箱、GitHub 组织、ICP/公安备案号）
│   ├── data/
│   │   └── projects.ts              # 作品数据源（中文主数据与类型定义）
│   ├── i18n/
│   │   ├── ui.ts                    # 中英文界面文案与路由工具函数
│   │   └── projects-en.ts           # 各项目的英文翻译数据
│   ├── layouts/
│   │   └── BaseLayout.astro         # 全局布局、SEO Meta、顶部极光与主题初始化
│   ├── components/
│   │   ├── Header.astro             # 极简非固定顶栏（导航 + 中/EN 切换 + 主题切换）
│   │   ├── Footer.astro             # 居中极简页脚（版权 + 备案号）
│   │   ├── ThemeToggle.astro        # 深色 / 浅色滑动胶囊开关
│   │   ├── BentoVisual.astro        # 首页微缩产品界面组件（纯 CSS/SVG）
│   │   ├── ProjectIcon.astro        # 项目矢量图标 / 图片图标
│   │   └── StatusBadge.astro        # 项目状态徽章
│   ├── views/
│   │   ├── HomeView.astro           # 首页视图（中英文共用）
│   │   ├── AboutView.astro          # 关于页视图（中英文共用）
│   │   ├── ProjectDetailView.astro  # 项目详情页视图（中英文共用）
│   │   └── ProjectPrivacyView.astro # 项目隐私政策页视图（中英文共用）
│   ├── pages/
│   │   ├── index.astro              # 中文首页 /
│   │   ├── about.astro              # 中文关于页 /about
│   │   ├── projects/[slug]/         # 中文项目详情与隐私政策
│   │   └── en/                      # 英文全套静态路由 /en/...
│   └── styles/
│       └── global.css               # Tailwind v4 入口与主题样式
└── docs/
    └── MAINTENANCE.md               # 本文档
```

## 日常维护

### 1. 修改备案号或配置联系邮箱

编辑 [src/config/site.ts](../src/config/site.ts)：

- **联系邮箱**：在 `author.email` 中填入邮箱地址，关于页与隐私政策页会自动展示邮箱入口；留空时自动隐藏。
- **ICP / 公安备案号**：
  ```ts
  filing: {
    icp: '浙ICP备2026061467号-2',
    icpUrl: 'https://beian.miit.gov.cn/',
    // 公安备案号下发后直接填写，例如 '浙公网安备 3301XXXXXXXXXX号'
    psb: '',
    psbUrl: 'https://beian.mps.gov.cn/#/query/webSearch',
    showPsbPlaceholder: false,
  }
  ```

### 2. 新增一个作品项目

1. 在 [src/data/projects.ts](../src/data/projects.ts) 的 `projects` 数组中追加一条项目对象。
2. 如需同步英文版，在 [src/i18n/projects-en.ts](../src/i18n/projects-en.ts) 中以相同的 `slug` 补充英文文案（未补充时英文页会自动回退中文，不会报错）。
3. 如需给新项目配真实截图或自定义图标，可将图片放入 `public/images/projects/` 并在项目对象中填写路径。
4. 运行 `pnpm build`，系统会自动生成中英文首页卡片、详情页（`/projects/<slug>`、`/en/projects/<slug>`）以及隐私政策页（`/projects/<slug>/privacy`、`/en/projects/<slug>/privacy`）。

### 3. 开启独立博客子域名或扩展 `kirkplay` 组织

在 [src/config/site.ts](../src/config/site.ts) 中：

- **启用博客入口（如 `https://blog.kirkdev.cn`）**：将 `nav` 中「博客」一项的 `enabled` 改为 `true`。
- **启用 `kirkplay` 组织**：将 `orgs.kirkplay.enabled` 改为 `true`，关于页会自动呈现多组织卡片。

## 构建与部署

执行 `pnpm build` 后，纯静态产物输出至 `dist/` 目录：

- **ECS 服务器（推荐，契合国内 ICP 备案）**：可将 `dist/` 目录直接部署到 Nginx 或 Caddy（也可通过 GitHub Actions 在 `git push` 时自动构建并 rsync 同步到服务器）。
- **国内静态托管 / CDN**（阿里云 ESA Pages / OSS+CDN、腾讯云 EdgeOne Pages 等）：
  - 构建命令：`pnpm build`
  - 输出目录：`dist`

ECS 手动发布脚本、首次 Nginx/Certbot 接入和回滚见 [DEPLOY.md](DEPLOY.md)。
