# kirkdev.cn — Kirk Dev 个人开发者官网

基于 **Astro + TypeScript + Tailwind CSS v4** 构建的纯静态个人开发者品牌主页与作品集官网，用于展示 `kirktools`（及未来 `kirkplay`）组织下的 Chrome 插件、独立应用与效率工具，同时承载各项目的官方介绍页与隐私政策页（适配 Chrome Web Store 审核）。

## 技术栈与特性

- **框架**：Astro（纯静态输出 `dist/`）+ TypeScript（严格模式）+ Tailwind CSS v4
- **主题**：现代极简科技风，支持浅色 / 深色主题切换（`localStorage` 记忆 + 跟随系统，无白屏闪烁）
- **国内访问友好**：零外部字体 CDN 依赖，适配国内静态托管 / 对象存储 + CDN 部署
- **零代码成本维护**：站点配置集中在 `src/config/site.ts`，作品列表集中在 `src/data/projects.ts`

## 目录结构

```text
kirkdev-site/
├── public/
│   └── favicon.svg                 # 站点图标（可在 public/images/projects/ 放置项目截图与图标）
├── src/
│   ├── config/
│   │   └── site.ts                 # 站点信息、导航、GitHub 组织、ICP/公安备案号配置
│   ├── data/
│   │   └── projects.ts             # 作品数据源与类型定义（新增项目自动生成详情页与隐私政策页）
│   ├── layouts/
│   │   └── BaseLayout.astro        # 全局布局、SEO Meta 与主题初始化脚本
│   ├── components/
│   │   ├── Header.astro            # 顶部响应式导航栏
│   │   ├── Footer.astro            # 全局页脚（版权 + ICP/公安备案号）
│   │   ├── ThemeToggle.astro       # 浅色/深色主题切换按钮
│   │   ├── ProjectCard.astro       # 作品卡片
│   │   ├── ProjectIcon.astro       # 项目图标（支持内置矢量图标或图片路径）
│   │   └── StatusBadge.astro       # 项目状态徽章（开发中 / 已发布 / 开源）
│   ├── pages/
│   │   ├── index.astro             # 首页（Hero + 精选作品墙）
│   │   ├── about.astro             # 关于页
│   │   └── projects/
│   │       └── [slug]/
│   │           ├── index.astro     # 项目详情页（/projects/[slug]）
│   │           └── privacy.astro   # 项目隐私政策页（/projects/[slug]/privacy）
│   └── styles/
│       └── global.css              # Tailwind 样式入口与基础排版
└── astro.config.mjs
```

## 本地开发

> Node.js 版本要求：`>= 22.12.0`

```bash
# 安装依赖
pnpm install

# 启动本地开发服务器（默认 http://localhost:4321）
pnpm dev

# 构建生产环境纯静态产物（输出到 dist/）
pnpm build

# 本地预览构建产物
pnpm preview
```

## 日常维护指南

### 1. 修改 ICP 备案号 / 补充公安备案号

编辑 [src/config/site.ts](src/config/site.ts) 中的 `filing` 字段：

```ts
filing: {
  icp: '浙ICP备2026061467号-2',
  icpUrl: 'https://beian.miit.gov.cn/',
  // 公安备案号下发后直接填写，例如 '浙公网安备 3301XXXXXXXXXX号'
  psb: '',
  psbUrl: 'https://beian.mps.gov.cn/#/query/webSearch',
  // 如果暂不想显示“公安备案号办理中”占位提示，可改为 false
  showPsbPlaceholder: true,
}
```

### 2. 新增一个作品项目

打开 [src/data/projects.ts](src/data/projects.ts)，在 `projects` 数组中追加一条对象记录即可：

- **自动生效**：首页卡片墙、项目详情页 `/projects/<slug>` 以及项目隐私政策页 `/projects/<slug>/privacy` 会随静态构建自动生成，无需新建页面文件。
- **截图与自定义图标**：可将图片放入 `public/images/projects/`，然后在项目配置中填写 `/images/projects/xxx.png`。
- **多组织筛选**：若新增项目设置 `org: 'kirkplay'`，首页作品墙会自动显示 `kirktools` / `kirkplay` 组织筛选按钮。

### 3. 开启独立博客子域名或 `kirkplay` 组织

在 [src/config/site.ts](src/config/site.ts) 中：

- **启用博客入口（如 `blog.kirkdev.cn`）**：将 `nav` 中「博客」一项的 `enabled` 改为 `true`（如需调整域名，直接修改 `href`）。
- **启用 `kirkplay` 组织**：将 `orgs.kirkplay.enabled` 改为 `true`，关于页会自动切换为活跃状态并展示 GitHub 链接。

## 构建与部署

执行 `pnpm build` 后，所有纯静态文件会输出至 `dist/` 目录，可直接部署至任意静态托管平台：

- **国内静态托管 / CDN**（腾讯云 EdgeOne Pages、阿里云 ESA Pages / OSS + CDN、又拍云等）：
  - 构建命令：`pnpm build`
  - 输出目录：`dist`
- **Nginx 自托管**：
  - 将 `dist/` 目录上传至服务器，配置 `root /path/to/dist;` 与 `try_files $uri $uri/ =404;` 即可。
