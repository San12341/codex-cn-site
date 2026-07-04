import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: '快速开始',
      items: ['getting-started', 'installation', 'configuration'],
    },
    {
      type: 'category',
      label: '核心功能',
      items: ['features/overview', 'features/approval-modes', 'features/sandbox', 'features/context'],
    },
    {
      type: 'category',
      label: '参考',
      items: ['cli-reference', 'config-file', 'troubleshooting'],
    },
  ],
  guides: [
    {
      type: 'category',
      label: '使用指南',
      items: ['guides/prompting', 'guides/instructions', 'guides/mcp', 'guides/automation', 'guides/best-practices'],
    },
  ],
};

export default sidebars;
