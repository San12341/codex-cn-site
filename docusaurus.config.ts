import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Codex 中文社区',
  tagline: 'OpenAI Codex CLI 中文文档、安装教程与使用指南',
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
          editUrl: 'https://github.com/openai/codex/tree/main/docs',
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
      {name: 'description', content: 'Codex CLI 中文文档与安装教程：覆盖安装、配置、模型选择、MCP、提示词工程与使用技巧，帮助中文用户快速上手 OpenAI Codex。'},
      {name: 'keywords', content: 'Codex, Codex CLI, Codex 中文, Codex 中文文档, Codex 安装教程, OpenAI Codex, AI 编程, 代码助手, terminal agent, codex app'},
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
          sidebarId: 'docs',
          position: 'left',
          label: '文档',
        },
        {
          type: 'docSidebar',
          sidebarId: 'guides',
          position: 'left',
          label: '指南',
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
          title: '文档',
          items: [
            {label: '快速开始', to: '/docs/getting-started'},
            {label: '安装指南', to: '/docs/installation'},
            {label: '配置', to: '/docs/configuration'},
            {label: 'CLI 参考', to: '/docs/cli-reference'},
          ],
        },
        {
          title: '指南',
          items: [
            {label: '提示词工程', to: '/docs/guides/prompting'},
            {label: 'MCP 集成', to: '/docs/guides/mcp'},
            {label: '自定义指令', to: '/docs/guides/instructions'},
          ],
        },
        {
          title: '社区',
          items: [
            {label: 'GitHub', href: 'https://github.com/openai/codex'},
            {label: 'Discord', href: 'https://discord.gg/openai'},
            {label: 'FAQ', to: '/faq'},
          ],
        },
        {
          title: '上游',
          items: [
            {label: 'OpenAI Codex', href: 'https://github.com/openai/codex'},
            {label: 'OpenAI', href: 'https://openai.com'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Codex 中文社区 · 本站为社区维护的非官方文档，OpenAI 和 Codex 是 OpenAI 的商标`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'python', 'typescript', 'javascript', 'rust', 'go', 'diff'],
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
                      'name': 'Codex CLI',
                      'applicationCategory': 'DeveloperApplication',
                      'operatingSystem': 'Linux, macOS, Windows',
                      'description': 'OpenAI 开源的 AI 编程命令行工具，支持终端交互、代码生成、自动修复等功能。',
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
