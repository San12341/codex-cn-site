import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  // 新手教程侧边栏
  tutorial: [
    'tutorial/learning-path',
    'tutorial/entry-map',
    'tutorial/subscribe',
    'tutorial/first-task',
    'tutorial/daily-workflow',
    'tutorial/mobile',
    'tutorial/third-party',
  ],

  // 环境准备侧边栏
  setup: [
    'setup/git',
    'setup/nodejs',
    'setup/python',
    'setup/vscode',
  ],

  // Codex CLI 侧边栏
  cli: [
    {
      type: 'category',
      label: '入门',
      items: ['cli/getting-started', 'cli/installation', 'cli/configuration'],
    },
    {
      type: 'category',
      label: '核心功能',
      items: ['cli/features/overview', 'cli/features/approval-modes', 'cli/features/sandbox', 'cli/features/context'],
    },
    {
      type: 'category',
      label: '使用指南',
      items: ['cli/guides/prompting', 'cli/guides/instructions', 'cli/guides/mcp', 'cli/guides/automation', 'cli/guides/best-practices'],
    },
    {
      type: 'category',
      label: '参考',
      items: ['cli/cli-reference', 'cli/troubleshooting'],
    },
  ],

  // Codex App 侧边栏
  app: [
    'app/overview',
    'app/installation',
    'app/features',
    'app/worktrees',
    'app/automations',
    'app/review',
    'app/browser',
    'app/local-environments',
    'app/commands',
    'app/settings',
    'app/windows',
    'app/troubleshooting',
  ],

  // 共享概念侧边栏
  shared: [
    'shared/sandbox',
    'shared/auth',
    'shared/config-file',
    'shared/mcp',
    'shared/skills',
  ],

  // 实战案例侧边栏
  examples: [
    'examples/overview',
    'examples/ppt-skill',
    'examples/drawio-mcp',
    'examples/playwright-mcp',
    'examples/hyperframes',
    'examples/obsidian',
    'examples/feishu-cli',
    'examples/llm-wiki',
    'examples/figma-mcp',
    'examples/notion-mcp',
    'examples/dkfile',
    'examples/remote-bugfix',
    'examples/chrome-browser',
    'examples/github-actions',
    'examples/clinical-review',
    'examples/lark-bridge',
  ],
};

export default sidebars;
