export interface NavItem {
  label: string;
  href: string;
  /** 是否为外部链接（如独立子域名 blog.kirkdev.cn） */
  external?: boolean;
  /** 控制是否在导航栏显示，便于预留后续模块 */
  enabled: boolean;
}

export interface OrgConfig {
  id: 'kirktools' | 'kirkplay';
  name: string;
  label: string;
  url: string;
  description: string;
  /** 是否在站点中公开展示该组织 */
  enabled: boolean;
}

export interface FilingConfig {
  /** 工信部 ICP 备案号，留空则不显示 */
  icp: string;
  icpUrl: string;
  /** 公安联网备案号（安备号），下发后填写，留空则显示占位或自动隐藏 */
  psb: string;
  psbUrl: string;
  /** 未填写公安备案号时是否显示“筹备中”占位提示 */
  showPsbPlaceholder: boolean;
}

export const siteConfig = {
  name: 'Kirk Dev',
  domain: 'kirkdev.cn',
  url: 'https://kirkdev.cn',
  title: 'Kirk Dev — 打造顺手的 AI 与效率小工具',
  description:
    'Kirk 的个人开发者品牌主页与作品集官网，集中展示 kirktools 组织下的 Chrome 插件、macOS 原生应用、CLI 工具、Agent Skill 与共享 Swift Package。',
  lang: 'zh-CN',
  copyrightStartYear: 2026,

  author: {
    name: 'Kirk',
    handle: '@kirktools',
    role: '独立开发者 · 工具构建者',
    /** 联系邮箱：开通或确定后在此填写，留空时页面自动隐藏邮箱入口 */
    email: '',
    githubOrgUrl: 'https://github.com/kirktools',
    bio: '专注于构建轻量、克制、顺手的 AI 与日常效率工具，涵盖 Chrome 浏览器扩展、原生 macOS 应用、CLI 工具、Agent Skill 及共享 Swift Package。',
  },

  hero: {
    badge: 'kirktools · 独立开发作品集',
    headline: 'Kirk Dev',
    subheadline: '打造顺手的 AI 与效率小工具',
    description:
      '这里是 Kirk 的开发者主页。我喜欢把高频痛点打磨成轻巧可靠的工具——从 Chrome 扩展到独立小应用，专注实用体验与隐私友好。',
  },

  /**
   * 顶部导航配置
   * 后续启用独立博客子域名（如 blog.kirkdev.cn）时，只需将对应项的 enabled 改为 true。
   */
  nav: [
    { label: '作品', href: '/', enabled: true },
    { label: '关于', href: '/about', enabled: true },
    {
      label: '博客',
      href: 'https://blog.kirkdev.cn',
      external: true,
      enabled: false,
    },
  ] satisfies NavItem[],

  /**
   * GitHub 组织配置（预留 kirkplay 扩展位）
   */
  orgs: {
    kirktools: {
      id: 'kirktools',
      name: 'kirktools',
      label: '效率与 AI 工具',
      url: 'https://github.com/kirktools',
      description: 'Chrome 插件、macOS 原生应用、CLI 工具与 Agent Skill 等开源效率工具。',
      enabled: true,
    },
    kirkplay: {
      id: 'kirkplay',
      name: 'kirkplay',
      label: '创意与实验项目',
      url: 'https://github.com/kirkplay',
      description: '互动实验、趣味小应用与探索性项目（筹备中）。',
      enabled: false,
    },
  } satisfies Record<'kirktools' | 'kirkplay', OrgConfig>,

  /**
   * 站点备案信息（统一在页脚渲染）
   */
  filing: {
    icp: '浙ICP备2026061467号-2',
    icpUrl: 'https://beian.miit.gov.cn/',
    psb: '浙公网安备33018302002236号',
    psbUrl: 'https://beian.mps.gov.cn/#/query/webSearch?code=33018302002236',
    showPsbPlaceholder: false,
  } satisfies FilingConfig,
} as const;
