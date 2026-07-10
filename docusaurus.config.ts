import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Codex 中文社区',
  tagline: 'OpenAI Codex 中文文档——CLI 终端工具与 App 桌面应用的完整安装教程、配置参考与使用指南',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://codex-cn.org',
  baseUrl: '/',

  onBrokenLinks: 'warn',
  onBrokenAnchors: 'warn',

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/og-image.svg',
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: false,
    },
    metadata: [
      {name: 'description', content: 'Codex 中文文档：覆盖 Codex CLI 终端工具与 Codex App 桌面应用的安装、配置、模型选择、MCP、提示词工程与使用技巧，帮助中文用户快速上手 OpenAI Codex。'},
      {name: 'keywords', content: 'Codex, Codex CLI, Codex App, Codex 中文, Codex 中文文档, Codex 安装教程, OpenAI Codex, AI 编程, 代码助手, terminal agent, desktop app'},
      // 国内搜索引擎收录验证（部署后替换为你自己的验证码）
      // {name: 'baidu-site-verification', content: 'codeva-XXXXXXXX'},
      // {name: 'sogou_site_verification', content: 'XXXXXXXX'},
      // {name: 'bytedance-verification-code', content: 'XXXXXXXX'},
      // 允许 AI 搜索引擎抓取
      {name: 'robots', content: 'index,follow,max-image-preview:large,max-snippet:-1'},
    ],
    navbar: {
      title: 'Codex 中文社区',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorial',
          position: 'left',
          label: '新手教程',
        },
        {
          type: 'docSidebar',
          sidebarId: 'setup',
          position: 'left',
          label: '环境准备',
        },
        {
          type: 'docSidebar',
          sidebarId: 'cli',
          position: 'left',
          label: 'Codex CLI',
        },
        {
          type: 'docSidebar',
          sidebarId: 'app',
          position: 'left',
          label: 'Codex App',
        },
        {
          type: 'docSidebar',
          sidebarId: 'shared',
          position: 'left',
          label: '核心概念',
        },
        {
          type: 'docSidebar',
          sidebarId: 'examples',
          position: 'left',
          label: '实战案例',
        },
        {to: '/faq', label: 'FAQ', position: 'left'},
        {
          href: 'https://github.com/openai/codex',
          label: 'GitHub',
          position: 'right',
          className: 'navbar-github-link',
          'aria-label': 'GitHub 仓库',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '新手教程',
          items: [
            {label: '学习路线', to: '/docs/tutorial/learning-path'},
            {label: '入口地图', to: '/docs/tutorial/entry-map'},
            {label: '订阅指南', to: '/docs/tutorial/subscribe'},
            {label: '第一个任务', to: '/docs/tutorial/first-task'},
          ],
        },
        {
          title: '环境准备',
          items: [
            {label: 'Git', to: '/docs/setup/git'},
            {label: 'Node.js', to: '/docs/setup/nodejs'},
            {label: 'Python', to: '/docs/setup/python'},
            {label: 'VS Code', to: '/docs/setup/vscode'},
          ],
        },
        {
          title: 'Codex CLI',
          items: [
            {label: '快速开始', to: '/docs/cli/getting-started'},
            {label: '安装指南', to: '/docs/cli/installation'},
            {label: 'CLI 参考', to: '/docs/cli/cli-reference'},
            {label: '故障排除', to: '/docs/cli/troubleshooting'},
          ],
        },
        {
          title: 'Codex App',
          items: [
            {label: '概览', to: '/docs/app/overview'},
            {label: '安装指南', to: '/docs/app/installation'},
            {label: '核心功能', to: '/docs/app/features'},
            {label: 'Worktree', to: '/docs/app/worktrees'},
          ],
        },
        {
          title: '核心概念',
          items: [
            {label: '安全沙箱', to: '/docs/shared/sandbox'},
            {label: '认证方式', to: '/docs/shared/auth'},
            {label: 'MCP 集成', to: '/docs/shared/mcp'},
            {label: 'Agent Skills', to: '/docs/shared/skills'},
          ],
        },
        {
          title: '社区',
          items: [
            {label: '案例库总览', to: '/docs/examples/overview'},
            {label: 'GitHub', href: 'https://github.com/openai/codex'},
            {label: 'Discord', href: 'https://discord.gg/openai'},
            {label: 'FAQ', to: '/faq'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Codex 中文社区 · 本站为社区维护的非官方文档，OpenAI 和 Codex 是 OpenAI 的商标`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'python', 'typescript', 'javascript', 'rust', 'go', 'diff', 'toml'],
    },
  } satisfies Preset.ThemeConfig,

  plugins: [
    // 结构化数据注入插件
    async function structuredDataPlugin() {
      return {
        name: 'structured-data',
        injectHtmlTags() {
          return {
            headTags: [
              {
                tagName: 'script',
                attributes: {type: 'application/ld+json'},
                innerHTML: JSON.stringify({
                  '@context': 'https://schema.org',
                  '@graph': [
                    {
                      '@type': 'Organization',
                      '@id': 'https://codex-cn.org/#organization',
                      'name': 'Codex 中文社区',
                      'url': 'https://codex-cn.org/',
                      'sameAs': ['https://github.com/openai/codex'],
                    },
                    {
                      '@type': 'WebSite',
                      '@id': 'https://codex-cn.org/#website',
                      'url': 'https://codex-cn.org/',
                      'name': 'Codex 中文社区',
                      'description': 'OpenAI Codex CLI 中文文档与安装教程',
                      'inLanguage': 'zh-CN',
                      'publisher': {'@id': 'https://codex-cn.org/#organization'},
                    },
                    {
                      '@type': 'SoftwareApplication',
                      'name': 'Codex',
                      'applicationCategory': 'DeveloperApplication',
                      'operatingSystem': 'Linux, macOS, Windows',
                      'description': 'OpenAI Codex——包含终端 CLI 工具和桌面 App 应用的 AI 编程助手，支持终端交互、多线程并行、Worktree 管理、自动化任务与代码生成。',
                      'url': 'https://github.com/openai/codex',
                      'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'},
                      'license': 'https://github.com/openai/codex/blob/main/LICENSE',
                    },
                  ],
                }),
              },
            ],
          };
        },
      };
    },
  ],
};

export default config;
