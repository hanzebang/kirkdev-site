export type Locale = 'zh' | 'en';

export const ui = {
  zh: {
    htmlLang: 'zh-CN',
    siteTitle: 'Kirk Dev — 打造顺手的 AI 与原生效率工具',
    siteDescription:
      'Kirk 的个人开发者品牌主页与作品集官网，集中展示 kirktools 组织下的 Chrome 插件、macOS 原生应用、CLI 工具、Agent Skill 与开源工具。',
    nav: {
      projects: '作品',
      about: '关于',
      blog: '博客',
    },
    hero: {
      badge: 'Open Source · 独立开发',
      subtitle: '打造顺手的 AI 与原生效率工具',
      explore: '探索作品',
      github: 'GitHub',
    },
    home: {
      viewDetails: '查看详情',
      swiftPackagesTitle: 'Swift Packages',
      pkgTaglines: {
        'pkg-logging': '结构化本机诊断日志',
        'pkg-translation': '共享翻译与双语组件',
      },
    },
    bento: {
      aiBoardTitle: 'AI 权益看板',
      geminiMeta: '5h · 82%',
      flowMeta: '月度 · 68%',
      colabMeta: 'CU · 54%',
      antigravityMeta: '配额 · 91%',
      hotkeyAction: '切换 / 隐藏',
      hotkeyTrans: '译',
      skillPipeline: '子代理隔离 · 原图归档',
      skillTags: ['文生图', '多轮改图', 'Veo 视频'],
      certupLine1: '✓ HTTP-01 无侵入签发完成',
      certupLine2: '✓ nginx -t 校验通过 · 已重载',
      certupLine3: '✓ HTTPS 200 · systemd 自动续期',
    },
    category: {
      'chrome-extension': 'Chrome 插件',
      app: 'macOS 应用',
      cli: 'CLI 工具',
      'agent-skill': 'Agent Skill',
      'swift-package': 'Swift Package',
      tool: '效率工具',
      experiment: '实验项目',
    },
    status: {
      'in-development': '开发中',
      released: '已发布',
      'open-source': '开源',
    },
    detail: {
      breadcrumbHome: '作品',
      download: '下载 / 获取',
      website: '项目官网',
      githubRepo: 'GitHub 仓库',
      privacy: '隐私政策',
      overviewTitle: '项目介绍',
      featuresTitle: '核心功能',
      previewTitle: '界面预览',
      previewHintWebsite: '完整演示可前往项目官网查看',
      previewHintPending: '预览截图待补充',
      installTitle: '安装与使用',
      privacyCardTitle: '隐私与权限说明',
      privacyCardDesc: (name: string) =>
        `查看 ${name} 的完整隐私政策、数据本地存储方式与权限用途说明。`,
      privacyCardBtn: '查看隐私政策',
    },
    privacy: {
      pageTitle: (name: string) => `${name} 隐私政策`,
      pageDesc: (name: string) => `${name} 官方隐私政策与权限使用说明。`,
      breadcrumbPrivacy: '隐私政策',
      updatedAt: '最近更新日期：',
      coreTitle: '隐私保护核心原则',
      sec1: '一、数据收集与使用',
      sec2: '二、本地存储说明',
      sec3: '三、权限说明',
      sec3Intro: '本产品仅申请实现核心功能所必需的最小权限：',
      sec4: '四、第三方服务与追踪',
      sec5: '五、政策变更与联系方式',
      sec5Intro:
        '如本隐私政策发生更新，我们会在本页面发布修订版本并更新顶部日期。如果你对本产品的隐私保护有任何疑问或建议，请通过以下方式联系开发者：',
      emailLabel: '联系邮箱：',
      repoLabel: '项目仓库：',
      backToDetail: (name: string) => `返回 ${name} 项目详情`,
    },
    about: {
      pageTitle: '关于',
      pageDesc: '关于 Kirk 与 Kirk Dev。',
      eyebrow: 'About',
      greeting: '你好，我是 Kirk',
      role: '独立开发者 · 工具构建者',
      bio1: '专注于构建轻量、克制、顺手的 AI 与日常效率工具，涵盖 Chrome 浏览器扩展、原生 macOS 应用、CLI 工具、Agent Skill 及共享 Swift Package。',
      bio2: '这个站点既是我的个人开发者作品集，也是各个项目的官方介绍页与隐私政策承载页。未来还会逐步拓展更多创意实验项目，并在独立子域名分享技术笔记。',
      focusTitle: '关注方向',
      focusAreas: [
        {
          title: 'AI 工具与 Agent 工作流',
          description:
            '围绕主流大模型与 AI 生态，打造减少上下文切换、复用本地能力的实用插件、Agent Skill 与小工具。',
        },
        {
          title: '原生 macOS、浏览器扩展与 CLI',
          description:
            '基于 Swift / SwiftUI / AppKit、Manifest V3 与零依赖 Node.js，构建轻量、无侵入、本地优先的效率工具。',
        },
        {
          title: '独立应用与极简体验',
          description:
            '注重清晰的信息层级、克制的视觉设计与键盘优先交互，让工具本身安静而顺手。',
        },
        {
          title: '开放与隐私友好',
          description:
            '坚持透明的权限声明与本地优先存储，尽可能开源项目代码，接受社区反馈与共建。',
        },
      ],
      orgsTitle: 'GitHub 组织',
      orgActive: '活跃',
      orgUpcoming: '筹备中',
      visitGithub: '访问 GitHub',
      orgs: {
        kirktools: {
          label: '效率与 AI 工具',
          description: 'Chrome 插件、原生 macOS 应用、CLI 工具与 Agent Skill 等开源工具。',
        },
        kirkplay: {
          label: '创意与实验项目',
          description: '互动实验、趣味小应用与探索性项目（筹备中）。',
        },
      },
      contactTitle: '联系方式',
      contactDesc: '如果你对我的工具项目有任何建议、Bug 反馈或合作想法，欢迎通过以下方式联系我：',
    },
    footer: {
      about: '关于',
      psbPending: '公安备案号办理中',
    },
    a11y: {
      toggleTheme: '切换浅色或深色主题',
      switchLang: 'Switch to English',
      openMenu: '打开导航菜单',
      visitGithub: '访问 kirktools GitHub',
    },
  },
  en: {
    htmlLang: 'en',
    siteTitle: 'Kirk Dev — Crafting Native & AI Productivity Tools',
    siteDescription:
      "Kirk's indie developer homepage & portfolio featuring open-source Chrome extensions, native macOS apps, CLI tools, Agent Skills, and Swift packages under kirktools.",
    nav: {
      projects: 'Projects',
      about: 'About',
      blog: 'Blog',
    },
    hero: {
      badge: 'Open Source · Indie Studio',
      subtitle: 'Crafting fast, local-first AI & native productivity tools',
      explore: 'Explore Tools',
      github: 'GitHub',
    },
    home: {
      viewDetails: 'View Details',
      swiftPackagesTitle: 'Swift Packages',
      pkgTaglines: {
        'pkg-logging': 'Structured local diagnostics',
        'pkg-translation': 'Native translation & UI kit',
      },
    },
    bento: {
      aiBoardTitle: 'AI Quota Board',
      geminiMeta: '5h · 82%',
      flowMeta: 'Mo · 68%',
      colabMeta: 'CU · 54%',
      antigravityMeta: 'Cap · 91%',
      hotkeyAction: 'Focus / Hide',
      hotkeyTrans: 'A',
      skillPipeline: 'Subagent · Original Archive',
      skillTags: ['Text-to-Image', 'Multi-Turn', 'Veo Video'],
      certupLine1: '✓ HTTP-01 non-invasive cert issued',
      certupLine2: '✓ nginx -t passed · reloaded',
      certupLine3: '✓ HTTPS 200 · systemd timer active',
    },
    category: {
      'chrome-extension': 'Chrome Extension',
      app: 'macOS App',
      cli: 'CLI Tool',
      'agent-skill': 'Agent Skill',
      'swift-package': 'Swift Package',
      tool: 'Utility',
      experiment: 'Experiment',
    },
    status: {
      'in-development': 'In Progress',
      released: 'Released',
      'open-source': 'Open Source',
    },
    detail: {
      breadcrumbHome: 'Projects',
      download: 'Download',
      website: 'Website',
      githubRepo: 'GitHub Repo',
      privacy: 'Privacy Policy',
      overviewTitle: 'Overview',
      featuresTitle: 'Key Features',
      previewTitle: 'Preview',
      previewHintWebsite: 'Visit the project website for interactive demos',
      previewHintPending: 'Screenshots coming soon',
      installTitle: 'Installation & Usage',
      privacyCardTitle: 'Privacy & Permissions',
      privacyCardDesc: (name: string) =>
        `Read the complete privacy policy, local storage guarantees, and permission details for ${name}.`,
      privacyCardBtn: 'Read Privacy Policy',
    },
    privacy: {
      pageTitle: (name: string) => `${name} Privacy Policy`,
      pageDesc: (name: string) => `Official privacy policy and permissions statement for ${name}.`,
      breadcrumbPrivacy: 'Privacy Policy',
      updatedAt: 'Last updated: ',
      coreTitle: 'Core Privacy Principles',
      sec1: '1. Data Collection & Usage',
      sec2: '2. Local Storage',
      sec3: '3. Permissions',
      sec3Intro: 'This product requests only the minimum permissions required for its core features:',
      sec4: '4. Third-Party Services & Tracking',
      sec5: '5. Updates & Contact',
      sec5Intro:
        'If this policy is updated, we will publish the revised version on this page and update the date above. For any privacy questions or feedback, please reach out via:',
      emailLabel: 'Email: ',
      repoLabel: 'Repository: ',
      backToDetail: (name: string) => `Back to ${name}`,
    },
    about: {
      pageTitle: 'About',
      pageDesc: 'About Kirk and Kirk Dev.',
      eyebrow: 'About',
      greeting: "Hi, I'm Kirk",
      role: 'Indie Developer · Toolmaker',
      bio1: 'I build lightweight, restrained, local-first AI and productivity tools—spanning Chrome extensions, native macOS apps, CLI utilities, Agent Skills, and shared Swift packages.',
      bio2: 'This site serves as my personal portfolio as well as the official landing and privacy policy hub for each project. More creative experiments and technical notes are on the way.',
      focusTitle: 'Focus Areas',
      focusAreas: [
        {
          title: 'AI Tools & Agent Workflows',
          description:
            'Focused utilities and Agent Skills around modern AI ecosystems that reduce context switching and make everyday usage effortless.',
        },
        {
          title: 'Native macOS, Extensions & CLIs',
          description:
            'Built with Swift, SwiftUI, AppKit, Manifest V3, and zero-dependency Node.js—lightweight, non-invasive, and local-first.',
        },
        {
          title: 'Minimal Craft & Keyboard-First UX',
          description:
            'Clean visual hierarchy, quiet interfaces, and snappy keyboard-driven workflows that stay out of your way.',
        },
        {
          title: 'Open Source & Privacy-Friendly',
          description:
            'Transparent permission boundaries, local-only storage by default, and open-source code under permissive licenses.',
        },
      ],
      orgsTitle: 'GitHub Organizations',
      orgActive: 'Active',
      orgUpcoming: 'Planned',
      visitGithub: 'Visit GitHub',
      orgs: {
        kirktools: {
          label: 'AI & Productivity Tools',
          description: 'Open-source Chrome extensions, native macOS apps, CLI tools, and Agent Skills.',
        },
        kirkplay: {
          label: 'Creative Experiments',
          description: 'Interactive experiments, playful micro-apps, and prototypes (coming soon).',
        },
      },
      contactTitle: 'Contact',
      contactDesc:
        'Have feedback, bug reports, or ideas for collaboration? Feel free to get in touch:',
    },
    footer: {
      about: 'About',
      psbPending: 'PSB Filing Pending',
    },
    a11y: {
      toggleTheme: 'Toggle light or dark theme',
      switchLang: '切换到简体中文',
      openMenu: 'Toggle navigation menu',
      visitGithub: 'Visit kirktools on GitHub',
    },
  },
} as const;

export function getPrefix(locale: Locale): string {
  return locale === 'en' ? '/en' : '';
}

export function withLocalePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'zh') return normalized;
  return normalized === '/' ? '/en' : `/en${normalized}`;
}

export function getSwitchLocalePath(currentPathname: string, currentLocale: Locale): string {
  const clean = currentPathname.replace(/\/+$/, '') || '/';
  if (currentLocale === 'zh') {
    return clean === '/' ? '/en' : `/en${clean}`;
  }
  const stripped = clean.replace(/^\/en(?=\/|$)/, '') || '/';
  return stripped;
}
