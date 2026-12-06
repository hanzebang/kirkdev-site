export type ProjectStatus = 'in-development' | 'released' | 'open-source';

export type ProjectOrg = 'kirktools' | 'kirkplay';

export type ProjectCategory =
  | 'chrome-extension'
  | 'app'
  | 'cli'
  | 'agent-skill'
  | 'swift-package'
  | 'tool'
  | 'experiment';

export type ProjectAccent = 'sky' | 'violet' | 'amber' | 'emerald' | 'cyan' | 'rose';

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectScreenshot {
  title: string;
  caption: string;
  /** 截图路径（如 /images/projects/google-ai-hub-1.png），留空则展示精致窗口占位卡片 */
  src?: string;
}

export interface ProjectPrivacy {
  updatedAt: string;
  summary: string;
  dataCollection: string;
  localStorage: string;
  permissions: {
    name: string;
    reason: string;
  }[];
  thirdParty: string;
  contactEmail?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  org: ProjectOrg;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  /** 卡片主题点缀色 */
  accent: ProjectAccent;
  /** 2~3 个精炼卖点短标签，用于首页卡片快速扫读 */
  highlights: string[];
  /** 图标标识（内置矢量图标名）或 /images/projects/... 图片路径 */
  icon:
    | 'sparkles'
    | 'camera'
    | 'command'
    | 'clipboard'
    | 'package'
    | 'languages'
    | 'terminal'
    | 'wand'
    | 'puzzle'
    | 'layers'
    | string;
  techStack: string[];
  githubUrl: string;
  /** 独立官网或文档地址（可选） */
  websiteUrl?: string;
  /** 商店或正式版下载链接（可选） */
  storeUrl?: string;
  version?: string;
  features: ProjectFeature[];
  screenshots: ProjectScreenshot[];
  installSteps: string[];
  privacy: ProjectPrivacy;
}

export const statusMeta: Record<
  ProjectStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  'in-development': {
    label: '开发中',
    dotClass: 'bg-amber-500',
    badgeClass:
      'bg-amber-500/10 text-amber-700 ring-amber-500/20 dark:text-amber-300 dark:ring-amber-400/25',
  },
  released: {
    label: '已发布',
    dotClass: 'bg-emerald-500',
    badgeClass:
      'bg-emerald-500/10 text-emerald-700 ring-emerald-500/20 dark:text-emerald-300 dark:ring-emerald-400/25',
  },
  'open-source': {
    label: '开源',
    dotClass: 'bg-sky-500',
    badgeClass:
      'bg-sky-500/10 text-sky-700 ring-sky-500/20 dark:text-sky-300 dark:ring-sky-400/25',
  },
};

export const accentMeta: Record<
  ProjectAccent,
  {
    iconBox: string;
    hoverBorder: string;
    glow: string;
    pill: string;
    titleHover: string;
  }
> = {
  sky: {
    iconBox:
      'border-sky-500/20 bg-gradient-to-br from-sky-500/15 via-sky-500/5 to-indigo-500/15 text-sky-600 dark:border-sky-400/25 dark:text-sky-400',
    hoverBorder: 'hover:border-sky-500/40 dark:hover:border-sky-400/40',
    glow: 'from-sky-500/12 via-sky-500/4 to-transparent dark:from-sky-400/15',
    pill: 'bg-sky-500/8 text-sky-700 border-sky-500/15 dark:bg-sky-400/10 dark:text-sky-300 dark:border-sky-400/20',
    titleHover: 'group-hover:text-sky-600 dark:group-hover:text-sky-400',
  },
  violet: {
    iconBox:
      'border-violet-500/20 bg-gradient-to-br from-violet-500/15 via-violet-500/5 to-fuchsia-500/15 text-violet-600 dark:border-violet-400/25 dark:text-violet-400',
    hoverBorder: 'hover:border-violet-500/40 dark:hover:border-violet-400/40',
    glow: 'from-violet-500/12 via-violet-500/4 to-transparent dark:from-violet-400/15',
    pill: 'bg-violet-500/8 text-violet-700 border-violet-500/15 dark:bg-violet-400/10 dark:text-violet-300 dark:border-violet-400/20',
    titleHover: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
  },
  amber: {
    iconBox:
      'border-amber-500/20 bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-orange-500/15 text-amber-600 dark:border-amber-400/25 dark:text-amber-400',
    hoverBorder: 'hover:border-amber-500/40 dark:hover:border-amber-400/40',
    glow: 'from-amber-500/12 via-amber-500/4 to-transparent dark:from-amber-400/15',
    pill: 'bg-amber-500/8 text-amber-700 border-amber-500/15 dark:bg-amber-400/10 dark:text-amber-300 dark:border-amber-400/20',
    titleHover: 'group-hover:text-amber-600 dark:group-hover:text-amber-400',
  },
  emerald: {
    iconBox:
      'border-emerald-500/20 bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-teal-500/15 text-emerald-600 dark:border-emerald-400/25 dark:text-emerald-400',
    hoverBorder: 'hover:border-emerald-500/40 dark:hover:border-emerald-400/40',
    glow: 'from-emerald-500/12 via-emerald-500/4 to-transparent dark:from-emerald-400/15',
    pill: 'bg-emerald-500/8 text-emerald-700 border-emerald-500/15 dark:bg-emerald-400/10 dark:text-emerald-300 dark:border-emerald-400/20',
    titleHover: 'group-hover:text-emerald-600 dark:group-hover:text-emerald-400',
  },
  cyan: {
    iconBox:
      'border-cyan-500/20 bg-gradient-to-br from-cyan-500/15 via-cyan-500/5 to-sky-500/15 text-cyan-600 dark:border-cyan-400/25 dark:text-cyan-400',
    hoverBorder: 'hover:border-cyan-500/40 dark:hover:border-cyan-400/40',
    glow: 'from-cyan-500/12 via-cyan-500/4 to-transparent dark:from-cyan-400/15',
    pill: 'bg-cyan-500/8 text-cyan-700 border-cyan-500/15 dark:bg-cyan-400/10 dark:text-cyan-300 dark:border-cyan-400/20',
    titleHover: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-400',
  },
  rose: {
    iconBox:
      'border-rose-500/20 bg-gradient-to-br from-rose-500/15 via-rose-500/5 to-pink-500/15 text-rose-600 dark:border-rose-400/25 dark:text-rose-400',
    hoverBorder: 'hover:border-rose-500/40 dark:hover:border-rose-400/40',
    glow: 'from-rose-500/12 via-rose-500/4 to-transparent dark:from-rose-400/15',
    pill: 'bg-rose-500/8 text-rose-700 border-rose-500/15 dark:bg-rose-400/10 dark:text-rose-300 dark:border-rose-400/20',
    titleHover: 'group-hover:text-rose-600 dark:group-hover:text-rose-400',
  },
};

export const categoryLabels: Record<ProjectCategory, string> = {
  'chrome-extension': 'Chrome 插件',
  app: 'macOS 应用',
  cli: 'CLI 工具',
  'agent-skill': 'Agent Skill',
  'swift-package': 'Swift Package',
  tool: '效率工具',
  experiment: '实验项目',
};

export const projects: Project[] = [
  {
    slug: 'google-ai-hub',
    name: 'Google AI Hub',
    tagline: 'Google AI 全档位权益与用量汇总看板（Chrome / macOS / AGY）',
    description:
      'Google AI Hub 是一款纯本地运行的开源 Google AI 权益与用量看板，以 Chrome Manifest V3 扩展为核心，并可选配套原生 macOS 菜单栏 App 与 Antigravity（AGY）插件。直接复用浏览器里已有的 Google 登录态，一键汇总 Google One、AI Studio / Cloud 赠金、Flow、Colab、Gemini Apps、NotebookLM 与 Antigravity 余量，全程不离本机。',
    org: 'kirktools',
    category: 'chrome-extension',
    status: 'open-source',
    featured: true,
    accent: 'sky',
    highlights: ['8 大权益看板', 'macOS / AGY 配套', '零凭据上传'],
    icon: 'sparkles',
    techStack: ['Chrome MV3', 'TypeScript', 'macOS', 'AGY Plugin', 'MIT'],
    githubUrl: 'https://github.com/kirktools/google-ai-hub',
    websiteUrl: 'https://kirktools.github.io/google-ai-hub/',
    storeUrl: 'https://github.com/kirktools/google-ai-hub/releases/latest',
    features: [
      {
        title: '自动识别全档位套餐与用量节奏',
        description:
          '优先从 one.google.com 自动识别 Free / AI Plus / AI Pro / AI Ultra (5x / 20x) 套餐与每月重置日，并按重置周期标注用量预留与透支节奏。',
      },
      {
        title: '8 大权益卡片全景看板',
        description:
          '覆盖 Google One 云盘、Cloud 赠金、Google Flow、Colab 计算单元、Google Gemini Apps（网页/App/桌面端共用额度）、NotebookLM、Antigravity 与生态福利，支持折叠、排序与手动校准。',
      },
      {
        title: '可选 macOS 菜单栏与 AGY 插件',
        description:
          '提供原生 macOS 菜单栏 App 与 Antigravity 侧边栏插件，优先通过本机 agy 实时读取 Antigravity 额度并展示运行态呼吸提示，绑定桌面共享桥后可合并查看全平台快照。',
      },
      {
        title: '一键同步、零凭据接触',
        description:
          '支持一键静默同步、chrome.alarms 低频定时刷新与顺路被动更新；不要求账号密码或 API Key，不申请 cookies 权限，所有缓存仅保存在本机。',
      },
    ],
    screenshots: [
      {
        title: '全档位权益与用量看板',
        caption: '一屏查看 8 大 Google AI 权益余量、用量节奏提示与月度防浪费提醒。',
      },
      {
        title: 'macOS 菜单栏与 AGY 桌面看板',
        caption: '可选配套原生 macOS 菜单栏 App 与 Antigravity 插件，实时查看额度与运行态。',
      },
    ],
    installSteps: [
      '前往 GitHub Releases 下载最新预构建包 google-ai-hub-chrome.zip 并解压（或直接让 AI 助手按官网 install.md 协助安装）。',
      '在 Chrome 地址栏打开 chrome://extensions/，开启右上角「开发者模式」，点击「加载已解压的扩展程序」并选择含 manifest.json 的目录。',
      '点击工具栏中的 Google AI Hub 图标，首次打开将自动触发「一键同步」并汇总当前权益。',
      '如需桌面看板，可在官网下载 macOS 菜单栏 App（DMG）或执行 agy plugin install 安装 AGY 插件，并在扩展设置中开启可选的「桌面共享」。',
    ],
    privacy: {
      updatedAt: '2026-12-07',
      summary:
        'Google AI Hub 遵循「零凭据接触」「最小权限」与「纯本地运行」原则。本扩展及配套桌面组件不运营任何数据收集服务器，不会上传、出售或向第三方共享你的个人数据。',
      dataCollection:
        '本扩展不要求输入 Google 账号密码或 API Key，不申请 cookies 权限，也不收集任何个人身份信息或浏览历史。同步时仅在你本地浏览器中读取白名单 Google 官方页面已渲染的可见用量文本。',
      localStorage:
        '所有权益缓存、主题偏好、排序与个人备注均仅保存在 Chrome 浏览器本地存储（chrome.storage.local）中。导出 JSON 备份时会自动剔除账号标签；卸载扩展或点击「一键清空缓存」即可彻底删除全部数据。',
      permissions: [
        {
          name: 'storage',
          reason: '在浏览器本地 chrome.storage.local 保存权益缓存、主题与卡片排序偏好。',
        },
        {
          name: 'tabs',
          reason: '一键同步时复用单个后台标签页并在读取完成后关闭；点击权益卡片时打开对应官方页面，不读取无关标签页内容。',
        },
        {
          name: 'alarms',
          reason: '支持可选的低频定时自动同步（最低 1 小时，可随时关闭），避免高频轮询。',
        },
        {
          name: 'nativeMessaging（可选，默认关闭）',
          reason: '仅在你主动开启「桌面共享」绑定 macOS 菜单栏 App 或 AGY 插件时申请，本地桥接仅传递看板所需的用量数值，不包含邮箱、账号标签、备注或凭据。',
        },
      ],
      thirdParty:
        '本扩展不包含任何第三方广告 SDK、统计埋点或跨站追踪代码。当你通过快捷入口访问 Google 官方站点时，适用 Google 各自的隐私政策。',
    },
  },
  {
    slug: 'screenshot',
    name: 'Screenshot',
    tagline: '独立、轻巧的原生 macOS 截图、滚动长图与标注工具',
    description:
      'Screenshot 是一款面向 macOS 14+ 的原生截图工具，一次框选即可完成区域截图、滚动长图拼接、GIF 录制、原位标注、屏幕贴图以及本机 OCR 文字提取。核心能力完全在本机完成，按需开启 AI 翻译与 AI 识图。',
    org: 'kirktools',
    category: 'app',
    status: 'open-source',
    featured: true,
    accent: 'violet',
    highlights: ['⌘⇧2 原位标注', '滚动长图 & GIF', '本机 OCR'],
    icon: 'camera',
    techStack: ['Swift 6', 'SwiftUI', 'AppKit', 'macOS 14+', 'MIT'],
    githubUrl: 'https://github.com/kirktools/screenshot',
    websiteUrl: 'https://kirktools.github.io/screenshot/',
    storeUrl: 'https://github.com/kirktools/screenshot/releases/latest',
    features: [
      {
        title: '一次框选，多形态采集',
        description:
          '支持预选窗口与自由框选，直接在同一选区进入原位标注、滚动长图拼接、GIF 录制（最高 10 fps / 60 秒）或钉在屏幕上的贴图参考。',
      },
      {
        title: '智能滚动长图拼接',
        description:
          '手动上下滚动自动拼接去重，稳定顶栏与底栏只保留一次，提供常驻预览、撤销与接续能力。',
      },
      {
        title: '精致原位标注与文字编辑',
        description:
          '内置箭头、矩形、圆形、实心打码与可重新编辑文字，支持矩形/椭圆移动与缩放、角点缩放、手柄旋转、字号透明度调节以及设置内开机自启。',
      },
      {
        title: '本机文字提取、翻译与 AI 识图',
        description:
          '本机离线识别截图文字并支持 Apple 本机翻译（macOS 15+）与原文/译文悬停联动高亮；AI 翻译与 AI 识图仅在你主动确认后发送。',
      },
    ],
    screenshots: [
      {
        title: '原位标注与统一工具栏',
        caption: '一次框选即可切换标注、滚动长图、GIF 录制、贴图与文字提取（截图可前往官网预览）。',
      },
      {
        title: '文字提取与双语联动高亮',
        caption: '悬停原文或译文句段自动联动高亮，支持本机离线翻译与按需 AI 识图。',
      },
    ],
    installSteps: [
      '支持 macOS 14+（Apple Silicon / Intel），前往 GitHub Releases 或官网下载最新 DMG 安装包。',
      '将 Screenshot.app 拖入「应用程序」文件夹；如遇未公证拦截提示，确认来源后在「系统设置 → 隐私与安全性」点击仍要打开。',
      '首次采集按系统提示授予「屏幕录制」权限（无需辅助功能或麦克风权限）。',
      '按下默认快捷键 ⌘⇧2 框选截图，或 ⌘⇧7 直接唤起滚动长截图。',
    ],
    privacy: {
      updatedAt: '2026-11-29',
      summary:
        'Screenshot 坚持本机优先：区域截图、滚动长图、GIF 录制、标注与文字识别（OCR）全部在本机离线完成，无需注册账号，不收集遥测数据。',
      dataCollection:
        '应用不收集、上传或共享你的截图图片与识别文本。仅当你主动点击「AI 翻译」或确认发送「AI 识图」时，才会向你所选择的模型服务发送对应文字或预览选区。',
      localStorage:
        '应用偏好设置与快捷键配置仅保存在本机 macOS 偏好域中，自带 API 密钥保存在系统钥匙串（Keychain）中。',
      permissions: [
        {
          name: '屏幕录制（Screen Recording）',
          reason: '用于捕获你框选的屏幕区域、滚动长图与 GIF 画面，不申请辅助功能或麦克风权限。',
        },
      ],
      thirdParty:
        '本应用不含任何广告或统计分析 SDK。主动使用外部 AI 翻译/识图服务时，适用对应 AI 服务提供商的隐私政策。',
    },
  },
  {
    slug: 'hotkey',
    name: 'Hotkey',
    tagline: '原生 macOS 菜单栏全局快捷键与应用快速切换工具',
    description:
      'Hotkey 是一款轻量、可扩展的原生 macOS 菜单栏快捷键工具。为常用应用绑定全局快捷键，一键完成启动、聚焦或隐藏切换；内置插件框架，支持安装官方划词翻译插件及其他原生扩展，全部配置保存在本机。',
    org: 'kirktools',
    category: 'app',
    status: 'open-source',
    featured: true,
    accent: 'amber',
    highlights: ['⌘⌥ 秒切应用', '原生插件框架', '划词翻译'],
    icon: 'command',
    techStack: ['Swift 6', 'SwiftUI', 'AppKit', 'macOS 14+', 'MIT'],
    githubUrl: 'https://github.com/kirktools/hotkey',
    websiteUrl: 'https://kirktools.github.io/hotkey/',
    storeUrl: 'https://github.com/kirktools/hotkey/releases/latest',
    features: [
      {
        title: '一键启动、聚焦与隐藏应用',
        description:
          '为任意本机应用绑定全局快捷键（推荐 ⌘⌥ 前缀）：未运行时启动，后台时置前，前台再次按下即隐藏。',
      },
      {
        title: '快捷键冲突检测与开机自启',
        description:
          '实时提示内部重复、系统快捷键与全局注册冲突；支持开机自启开关与登录项状态提示、配置导入导出以及上一份有效配置的自动恢复。',
      },
      {
        title: '原生外部插件扩展框架',
        description:
          '应用切换与外部功能解耦，官方提供 macOS 15+ 划词翻译插件（支持 Apple 本机翻译与按需 AI 翻译），停用插件自动回收进程与快捷键。',
      },
      {
        title: '脱敏本机诊断日志',
        description:
          '内置基于 KirkLogging 的本机诊断日志，支持按时间、模块与级别筛选导出 JSON，严格不记录原文、译文或凭据。',
      },
    ],
    screenshots: [
      {
        title: '菜单栏与快捷键管理面板',
        caption: '快速添加应用、录入全局快捷键并查看冲突状态。',
      },
      {
        title: '官方划词翻译浮窗',
        caption: '选中任意应用文字一键呼出本机翻译浮窗，支持双语联动高亮与按需 AI 翻译。',
      },
    ],
    installSteps: [
      '支持 macOS 14+（划词翻译插件需 macOS 15+），从 GitHub Releases 或官网下载最新安装包并拖入「应用程序」。',
      '打开 Hotkey 后点击菜单栏 ⌘ 图标进入设置。',
      '在「应用」中添加常用软件并录入快捷键（如 ⌘⌥B），按下即可切换或隐藏目标应用。',
      '如需划词翻译，可在「设置 → 插件 → 官方插件」中直接安装并绑定翻译快捷键。',
    ],
    privacy: {
      updatedAt: '2026-11-29',
      summary:
        'Hotkey 的快捷键配置、插件状态与诊断日志全部保存在本机，日常使用无需联网，也不上传任何使用记录。',
      dataCollection:
        '应用不收集你的按键行为、应用使用习惯或翻译文本。划词翻译默认调用本机 Apple Translation，仅在你主动点击「AI 翻译」时才向指定服务发送当前文本。',
      localStorage:
        '配置保存在本机 ~/Library/Application Support/Hotkey/，自带 API 密钥保存在 macOS 钥匙串中。',
      permissions: [
        {
          name: '辅助功能（仅划词翻译插件按需申请）',
          reason: '核心应用切换功能不申请辅助功能或屏幕录制权限；仅启用划词翻译插件读取选中文字时需手动授权。',
        },
      ],
      thirdParty:
        '不含任何第三方统计或广告组件。仅在你主动点击「检查更新…」时请求 GitHub Releases 获取新版本信息。',
    },
  },
  {
    slug: 'clipboard',
    name: 'Clipboard',
    tagline: '原生 macOS 菜单栏剪贴板历史与长期收藏工具',
    description:
      'Clipboard 是一款键盘优先的原生 macOS 菜单栏剪贴板工具，支持纯文本、网页链接与图片历史记录及独立长期收藏。自动跳过密码管理器标记的敏感内容，所有记录与图片缓存仅存本机，零云端同步与统计追踪。',
    org: 'kirktools',
    category: 'app',
    status: 'open-source',
    featured: true,
    accent: 'emerald',
    highlights: ['文本 / 链接 / 图片', '⌘P 钉住面板', '敏感内容跳过'],
    icon: 'clipboard',
    techStack: ['Swift 6', 'SwiftUI', 'AppKit', 'macOS 14+', 'MIT'],
    githubUrl: 'https://github.com/kirktools/clipboard',
    websiteUrl: 'https://kirktools.github.io/clipboard/',
    storeUrl: 'https://github.com/kirktools/clipboard/releases/latest',
    features: [
      {
        title: '文本、链接与图片全支持',
        description:
          '自动记录纯文本、URL 以及 PNG/JPEG/HEIC/GIF/WebP/TIFF 截图与图片，重复复制自动去重置顶，支持 10–500 条容量自定义。',
      },
      {
        title: '键盘优先与窗口钉住',
        description:
          '支持方向键选择、回车粘贴、⌘1/⌘2 切换最近与收藏、⌘D 收藏、⌘P 钉住面板连续多条复制，以及实时关键词搜索。',
      },
      {
        title: '独立长期收藏夹',
        description:
          '常用文案、代码片段与图片可一键收藏并自定义名称，不受历史条数淘汰或清空影响，跨重启持久保留。',
      },
      {
        title: '敏感内容自动跳过与离线隐私',
        description:
          '自动忽略 Concealed / Transient / AutoGenerated 等敏感剪贴板标记，支持一键暂停记录，日常完全离线运行。',
      },
    ],
    screenshots: [
      {
        title: '最近历史与实时搜索面板',
        caption: '可拖动缩放、可钉住悬浮的原生菜单栏面板，支持键盘全流程操作。',
      },
      {
        title: '长期收藏与隐私控制',
        caption: '独立收藏夹管理、一键暂停记录与 macOS 15.4+ 剪贴板权限状态展示。',
      },
    ],
    installSteps: [
      '支持 macOS 14+，前往 GitHub Releases 或官网下载最新 DMG 安装包并拖入「应用程序」。',
      '首次打开若遇未公证提示，在「系统设置 → 隐私与安全性」中点击「仍要打开」。',
      '启动后常驻菜单栏，可直接在菜单栏打开历史面板，也可配合 Hotkey 绑定全局快捷键呼出。',
      '正式版内置经 SHA-256 与同发布者证书校验的应用内更新，点击菜单栏「检查更新…」即可按需升级。',
    ],
    privacy: {
      updatedAt: '2026-11-29',
      summary:
        'Clipboard 所有剪贴板历史、长期收藏与图片缓存均严格保存在本机，不上传云端，不接入任何分析或统计 SDK。',
      dataCollection:
        '应用不向外部服务器上传任何剪贴板内容。内置对 ConcealedType、TransientType 与 AutoGeneratedType 等系统敏感标记的自动跳过机制，并提供「暂停记录」开关。',
      localStorage:
        '历史记录与收藏图片仅保存在本机应用数据目录中；本机诊断日志默认关闭且不包含剪贴板正文、链接、图片或哈希。',
      permissions: [
        {
          name: '剪贴板访问（NSPasteboard）',
          reason: '用于监听并本地缓存你复制的文本、链接与图片，方便检索与再次复制。',
        },
      ],
      thirdParty:
        '日常使用完全不联网。仅在你主动点击菜单栏「检查更新…」时连接 GitHub 官方发布接口获取版本清单。',
    },
  },
  {
    slug: 'gemini-web-skill',
    name: 'gemini-web-skill',
    tagline: '复用已登录 Chrome 驱动 Gemini 网页版生图、改图与 Veo 视频的 Agent Skill',
    description:
      'gemini-web-skill 是一款轻量、稳妥的开源 Agent Skill。通过本机已安装的 chrome-use 驱动你真实已登录的 Chrome 操作 gemini.google.com，直接消耗你的 Gemini App 订阅额度完成文生图、多轮改图/垫图与 Veo 视频生成，并按原图字节自动归档到本地工程目录，不走任何逆向 Cookie 或私有接口。',
    org: 'kirktools',
    category: 'agent-skill',
    status: 'open-source',
    featured: true,
    accent: 'rose',
    highlights: ['文生图 / 改图 / Veo', '子代理上下文隔离', '原图安全归档'],
    icon: 'wand',
    techStack: ['Agent Skill', 'chrome-use', 'Python 3', 'MIT'],
    githubUrl: 'https://github.com/kirktools/gemini-web-skill',
    websiteUrl: 'https://kirktools.github.io/gemini-web-skill/',
    features: [
      {
        title: '文生图、多轮改图与 Veo 视频',
        description:
          '覆盖文生图、复用 conversation_url 多轮改图、本地参考图垫图以及网页版 Veo 生视频，默认原样归档下载字节与格式，不擅自压缩。',
      },
      {
        title: '子代理隔离与 Prompt Cache 保护',
        description:
          '约定优先在子代理中执行浏览器交互，只向主编程对话回传状态、归档路径与对话链接，避免 DOM 快照污染上下文并保住缓存。',
      },
      {
        title: '生成前查重与安全下载归档',
        description:
          '生成前自动检查目标文件是否已存在以避免浪费订阅额度；归档脚本通过下载前后快照比对与大小稳定校验，绝不误动无关旧文件。',
      },
      {
        title: '零逆向、遇人机验证立即交还用户',
        description:
          '全程在本机运行，不提取或传输 Cookie/Token，不调用非官方私有接口；遇到登录墙、CAPTCHA 或额度耗尽时立即暂停交由你手动处理。',
      },
    ],
    screenshots: [
      {
        title: '多轮生图与原图归档工作流',
        caption: '在编程对话中直接调用，复用 Gemini 云端上下文迭代素材并安全归档到项目目录。',
      },
      {
        title: '模块化会话与安全边界设计',
        caption: '共享底层会话安全层与任务流解耦，预留 Deep Research、Canvas 与批量改写扩展位。',
      },
    ],
    installSteps: [
      '确保本机 Chrome 已登录 gemini.google.com，并已安装配置 chrome-use（运行 chrome-use doctor 验证连通）及 Python 3.9+。',
      '推荐一键安装（自动识别 Antigravity、Claude Code、Codex、Cursor 等）：npx skills add kirktools/gemini-web-skill -g。',
      '若无需 Node，可直接 git clone https://github.com/kirktools/gemini-web-skill.git 到 ~/.agents/skills/gemini-web-skill。',
      '安装后即可在编程对话中自然调用，例如让 Agent 用 gemini-web-skill 生成头图并保存到指定项目路径。',
    ],
    privacy: {
      updatedAt: '2026-12-07',
      summary:
        'gemini-web-skill 是纯本地运行的开源 Agent Skill 与 Python 标准库脚本，不提取、存储或上传你的 Google Cookie、Token 或账号凭据，也不含任何遥测统计。',
      dataCollection:
        '本 Skill 不运营任何服务器，不收集你的提示词、生成图片或浏览记录。所有操作均直接发生在你本机已登录的 Chrome 浏览器与 gemini.google.com 之间。',
      localStorage:
        '仅将你明确请求生成的媒体文件从本机下载目录安全移动/重命名到你指定的项目路径，不写入额外持久化数据库或隐藏缓存。',
      permissions: [
        {
          name: '本机 chrome-use 浏览器控制',
          reason: '用于在你真实已登录的 Chrome 标签页中操作 gemini.google.com 页面并下载原图，绝不绕过登录墙或人机验证。',
        },
        {
          name: '下载目录与目标项目目录读写',
          reason: '用于比对新下载文件快照、等待下载稳定并归档重命名到你指定的项目路径。',
        },
      ],
      thirdParty:
        '不含任何第三方统计或广告组件。使用 gemini.google.com 时适用 Google 的服务条款与隐私政策，本开源项目与 Google 无关联。',
    },
  },
  {
    slug: 'certup',
    name: 'certup',
    tagline: '轻量、无侵入、可回滚的 Linux HTTPS 证书与 Nginx 自动化 CLI',
    description:
      'certup（@kirktools/certup）是一款零运行时依赖的 Linux 服务器 HTTPS 证书与 Nginx 站点自动化 CLI。将临时 HTTP-01 bootstrap、certbot certonly --webroot、配置备份回滚与 systemd 自动续期固化为一条命令，不侵入式改写你手写的 Nginx 业务模板。',
    org: 'kirktools',
    category: 'cli',
    status: 'open-source',
    featured: true,
    accent: 'cyan',
    highlights: ['无侵入签发', 'nginx -t 原子回滚', '零运行时依赖'],
    icon: 'terminal',
    techStack: ['Node.js >= 22.12', 'TypeScript', 'Certbot', 'Nginx', 'MIT'],
    githubUrl: 'https://github.com/kirktools/certup',
    storeUrl: 'https://github.com/kirktools/certup/releases/latest',
    features: [
      {
        title: '极简默认与模式自动推断',
        description:
          'sudo certup add example.com 默认走最安全的纯证书模式（不改动业务 Nginx 配置）；传入 --root 或 --proxy 自动生成静态站或反向代理 HTTPS 配置。',
      },
      {
        title: '无侵入签发与原子配置回滚',
        description:
          '使用临时 HTTP-01 bootstrap + certbot certonly --webroot，修改站点配置前按时间戳备份，仅当 nginx -t 通过才重载，失败自动恢复原文件。',
      },
      {
        title: '多发行版与全生命周期命令',
        description:
          '自动解析 nginx -T 识别站点目录（兼容 conf.d、sites-enabled、宝塔 vhost 等），内置 add、status、renew、remove 与 --dry-run 预检。',
      },
      {
        title: '零运行时依赖与安全命令执行',
        description:
          '纯 Node.js 标准库实现，无常驻进程、无遥测埋点；所有外部命令通过参数数组直接调用，并对域名、路径与文件名执行严格白名单校验。',
      },
    ],
    screenshots: [
      {
        title: '一条命令完成证书签发与续期',
        caption: '支持纯证书、静态站点（--root）与反向代理（--proxy）三种模式，并附 --dry-run 变更预检。',
      },
      {
        title: '证书状态检查与安全清理',
        caption: '通过 certup status / renew / remove 统一查看到期时间、演练续期或仅移除 certup 托管配置。',
      },
    ],
    installSteps: [
      '前置条件：Linux 服务器已安装 Node.js >= 22.12 与 Nginx，目标域名已解析至本机且开放 TCP 80 / 443。',
      '全局安装：npm install -g @kirktools/certup（或直接使用 sudo npx @kirktools/certup add example.com）。',
      '签发前可先运行 sudo certup add example.com --dry-run 预检环境与变更摘要，确认无误后去掉 --dry-run 执行。',
      '使用 sudo certup status 查看证书与 systemd 自动续期 timer 状态，或 sudo certup renew --dry-run 演练续期。',
    ],
    privacy: {
      updatedAt: '2026-12-07',
      summary:
        'certup 是纯本地执行的开源命令行工具，运行结束即退出，无常驻守护进程，也不收集或上报任何服务器信息、域名或遥测数据。',
      dataCollection:
        '本工具不向作者或第三方分析平台发送任何数据。仅在调用 Certbot 签发/续期证书时由 Certbot 与 Let’s Encrypt ACME 服务通信，以及在启用探活校验时向你指定的域名发起本地 HTTP/HTTPS 检测。',
      localStorage:
        '仅在你本机 Linux 服务器上读写 Nginx 独立站点配置、时间戳备份文件、ACME 验证目录及 Certbot 证书文件，不修改主 nginx.conf。',
      permissions: [
        {
          name: 'root / sudo 权限（Linux 服务器本机）',
          reason: '用于读写 Nginx 站点配置、调用 nginx -t / reload、运行 certbot 与配置 systemd 自动续期 timer。',
        },
      ],
      thirdParty:
        '零第三方运行时 npm 依赖，不含任何统计或广告组件。证书签发遵循 Let’s Encrypt / Certbot 的服务条款。',
    },
  },
  {
    slug: 'pkg-logging',
    name: 'KirkLogging',
    tagline: '面向 macOS 14+ 的本机结构化诊断日志 Swift Package',
    description:
      'KirkLogging（kirktools/pkg-logging）是 kirktools 原生 macOS 应用共用的本机诊断日志 Swift Package。基于 CocoaLumberjack 实现异步写入与自动轮转，统一定义了强脱敏诊断字段边界，并支持按时间、模块与级别筛选导出 JSON。',
    org: 'kirktools',
    category: 'swift-package',
    status: 'open-source',
    featured: true,
    accent: 'cyan',
    highlights: ['强脱敏边界', '自动轮转', 'JSON 筛选导出'],
    icon: 'package',
    techStack: ['Swift 6', 'Swift Package', 'CocoaLumberjack', 'macOS 14+', 'MIT'],
    githubUrl: 'https://github.com/kirktools/pkg-logging',
    features: [
      {
        title: '通道与角色隔离',
        description:
          '日志按 ~/Library/Logs/<app>/<channel>/<role>/ 目录清晰隔离，支持宿主进程与外部插件通过统一随机 operationID 串联排障。',
      },
      {
        title: '自动轮转与容量保护',
        description:
          '默认约 1 MiB 或按天轮转、最多保留 3 份归档；内置异步写入队列与满载丢弃计数（droppedEvents），不阻塞主线程。',
      },
      {
        title: '结构化筛选与 JSON 导出',
        description:
          '提供 export(to:matching:including:) 与 clear() 接口，方便宿主应用按时间范围、模块和日志级别筛选导出诊断报告。',
      },
      {
        title: '强脱敏隐私边界',
        description:
          '事件与错误限定为固定分类与耗时数值，从设计层面避免记录截图、用户文本、凭据、URL 或个人路径。',
      },
    ],
    screenshots: [
      {
        title: 'DiagnosticLog Swift API',
        caption: '简洁的类型安全诊断日志接入接口，支持宿主与插件共享操作链路 ID。',
      },
    ],
    installSteps: [
      '环境要求：macOS 14+ 与 Swift 6.0 工具链。',
      '在 Package.swift 的 dependencies 中添加 https://github.com/kirktools/pkg-logging.git，并通过 SemVer 标签固定版本。',
      '在目标 Target 中引入 KirkLogging 模块，初始化 DiagnosticLog 实例并调用 record(_:module:event:)。',
      '在包目录运行 swift test 可验证日志轮转、筛选导出与通道隔离。',
    ],
    privacy: {
      updatedAt: '2026-11-29',
      summary:
        'KirkLogging 是纯本机运行的开源 Swift Package，不发起任何网络请求，也不包含远端上报逻辑。',
      dataCollection:
        '本库仅在宿主应用显式启用后向本机日志目录写入脱敏诊断事件，不记录用户正文、图片、凭据或本机敏感路径。',
      localStorage:
        '日志文件存储在 ~/Library/Logs/<app>/<channel>/<role>/，宿主应用可随时调用 clear() 清除全部本地记录。',
      permissions: [
        {
          name: '本机用户日志目录读写',
          reason: '用于在宿主应用沙盒或用户 Logs 目录下写入、轮转与清理诊断日志文件。',
        },
      ],
      thirdParty:
        '仅依赖开源日志库 CocoaLumberjack 用于本地文件写入与轮转，不含任何网络或追踪组件。',
    },
  },
  {
    slug: 'pkg-translation',
    name: 'KirkTranslation',
    tagline: '面向 macOS 的共享翻译引擎与双语联动 UI Swift Package',
    description:
      'KirkTranslation（kirktools/pkg-translation）是 Screenshot 与 Hotkey 共用的翻译和图像分析 Swift Package，包含 KirkTranslation 核心引擎与 KirkTranslationUI 视图组件，统一封装 Apple 本机翻译、ChatGPT 授权与 OpenAI 兼容接口。',
    org: 'kirktools',
    category: 'swift-package',
    status: 'open-source',
    featured: true,
    accent: 'rose',
    highlights: ['Apple 本机翻译', '双语联动 UI', '图像分析'],
    icon: 'languages',
    techStack: ['Swift 6', 'Swift Package', 'SwiftUI', 'macOS 14+', 'MIT'],
    githubUrl: 'https://github.com/kirktools/pkg-translation',
    features: [
      {
        title: '多引擎统一适配',
        description:
          '同时支持 Apple 本机翻译 API（macOS 15+）、ChatGPT 套餐授权以及自定义 OpenAI 兼容 API，并提供统一的句段配对能力。',
      },
      {
        title: '双语联动高亮 UI 组件',
        description:
          'KirkTranslationUI 提供上下排列的原文与译文组件，支持自由选中、复制、在线编辑原文以及悬停对应句段联动高亮。',
      },
      {
        title: '显式确认的图像分析能力',
        description:
          '提供 ImageAnalysis 请求构造与输入大小校验，由宿主获取用户明确确认后再发送 PNG 图片进行分析。',
      },
      {
        title: '独立宿主授权隔离',
        description:
          '不同宿主应用与开发版分别拥有独立的偏好域与钥匙串服务标识，互不干扰。',
      },
    ],
    screenshots: [
      {
        title: 'KirkTranslationUI 原文/译文组件',
        caption: '在 Screenshot 与 Hotkey 中复用的双语对比视图，支持悬停句段联动高亮。',
      },
    ],
    installSteps: [
      '环境要求：部署目标 macOS 14+（Apple 本机翻译需 macOS 15+），Swift 6.0 工具链。',
      '在 Package.swift 中添加 https://github.com/kirktools/pkg-translation.git 并通过 Git SemVer 标签固定依赖。',
      '按需在 Target 中引入 KirkTranslation（核心引擎）和/或 KirkTranslationUI（SwiftUI 组件）。',
      '运行 swift test 可执行合成响应、会话读写与文本句段配对测试。',
    ],
    privacy: {
      updatedAt: '2026-11-29',
      summary:
        'KirkTranslation 是开源 Swift Package，本身不内置任何遥测或后台联网行为；网络请求仅在宿主调用外部翻译或图像分析接口时按需触发。',
      dataCollection:
        '本库不向作者或第三方分析平台收集数据。使用 Apple 本机翻译时全程离线；仅在用户主动触发外部 AI 翻译或图像分析时向配置的供应商发送对应内容。',
      localStorage:
        '授权会话与 API 密钥遵循宿主注入的服务标识，分别保存在本机应用偏好域与 macOS 钥匙串中。',
      permissions: [
        {
          name: '钥匙串与网络访问（按需）',
          reason: '仅在宿主启用外部 AI 翻译/识图服务时，用于安全存取凭据并向用户选定的接口发起请求。',
        },
      ],
      thirdParty:
        '不包含广告或统计组件；调用第三方大模型 API 时遵循对应服务商的隐私条款。',
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getActiveOrgs(): ProjectOrg[] {
  return Array.from(new Set(projects.map((p) => p.org)));
}

export function getActiveCategories(): ProjectCategory[] {
  return Array.from(new Set(projects.map((p) => p.category)));
}
