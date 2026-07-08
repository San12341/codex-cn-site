import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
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
    'shared/config',
    'shared/mcp',
    'shared/skills',
    'shared/config-file',
  ],
};

export default sidebars;
