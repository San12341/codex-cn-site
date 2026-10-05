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
