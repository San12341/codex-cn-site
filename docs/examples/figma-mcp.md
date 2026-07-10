---
sidebar_position: 9
title: Figma MCP：读懂设计稿
description: 读取设计稿并辅助实现前端页面
---

# Figma MCP：读懂设计稿

## 背景

[Figma](https://www.figma.com) 是主流的设计协作工具。**Figma MCP** 让 Codex 能够直接读取 Figma 设计稿——节点结构、样式参数、文本内容、组件层级——从而辅助前端开发者快速还原设计。

适用场景：

- 把设计稿转成高保真 HTML/CSS/React 代码
- 生成设计稿对应的流程图或组件文档
- 检查前端实现与设计稿的差异
- 为设计稿中的组件生成 Storybook 故事

## 环境

| 依赖 | 要求 |
|------|------|
| Codex CLI / App | 支持 MCP 的版本 |
| Figma 账号 | 有访问目标设计稿的权限 |
| Node.js | ≥ 18 |

## 操作步骤

### 1. 安装 Figma MCP

```bash
codex mcp add figma -- npx -y @figma/mcp-server@latest
```

### 2. 授权访问

Figma MCP 需要一个 **Personal Access Token**：

1. 打开 Figma → 设置 → Account → **Personal access tokens**。
2. 生成一个新 Token，权限至少包含「Read-only」。
3. 配置到 MCP（按 MCP 服务文档要求，通常通过环境变量）：

```bash
export FIGMA_API_KEY=figd_xxxxxxxxxxxx
```

验证：

```bash
codex mcp list
# figma 条目状态为 healthy
```

### 3. 读取设计稿并生成流程图

在 Codex 中提供 Figma 文件链接，要求生成流程图：

```text
读取这个 Figma 设计稿：https://www.figma.com/file/xxxxx
分析页面结构，生成一张用户流程图（Mermaid 格式），
描述用户从首页到完成下单的路径。
```

Codex 会调用 Figma MCP 读取设计稿节点，提取页面和跳转关系，输出流程图。

### 4. 生成高保真 UI 代码

```text
读取 Figma 设计稿 https://www.figma.com/file/xxxxx 中的 "Product Detail" 页面，
生成对应的 React 组件（使用 Tailwind CSS），
要求：
- 布局、颜色、间距与设计稿一致
- 组件可复用，props 清晰
- 响应式适配（桌面 + 移动）
- 图片用占位符，不要下载真实素材
```

Codex 会：

1. 读取设计稿的节点树和样式参数。
2. 映射为对应的 CSS/JSX 结构。
3. 输出可运行的组件代码。

### 5. 验证还原度

```text
对比 Figma 设计稿 https://www.figma.com/file/xxxxx 的 "Product Detail" 页面
和我当前项目的 src/pages/ProductDetail.tsx，
列出样式差异（颜色、间距、字体大小），
输出一个 diff 清单。
```

## 验证方法

- ✅ Codex 能正确读取 Figma 文件节点结构（终端输出中包含节点信息）。
- ✅ 生成的流程图与设计稿中的页面跳转一致。
- ✅ 生成的 UI 代码运行后，布局与设计稿视觉吻合。
- ✅ diff 清单准确指出实现与设计稿的差异。

## 风险提醒

:::warning
- **Token 保管**：Figma Personal Access Token 是敏感凭证，不要提交到代码仓库，用环境变量管理。
- **权限范围**：Token 只能读取你账号有权限的文件，共享文件需确认团队权限。
- **设计稿规范度**：如果设计师没有规范命名和使用组件，AI 读取的节点结构可能混乱，还原质量会下降。
- **图片素材**：MCP 读取的是结构数据，图片仍需手动导出或用占位符。
- **字体**：设计稿使用的字体可能需要单独购买授权。
:::
