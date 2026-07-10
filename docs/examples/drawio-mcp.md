---
sidebar_position: 3
title: Draw.io MCP：AI 自动绘制架构图
description: 通过 MCP 生成架构图和流程图
---

# Draw.io MCP：AI 自动绘制架构图

## 背景

画架构图是技术沟通的刚需，但手动画图效率低、改图更痛苦。**Draw.io MCP** 让 Codex 直接具备绘制和编辑 Draw.io 图表的能力——你用自然语言描述系统结构，它自动生成可编辑的 `.drawio` 文件。

适用场景：

- 系统架构图、服务依赖图
- 业务流程图、状态机
- 数据库 ER 图
- CI/CD 流水线示意图

## 环境

| 依赖 | 要求 |
|------|------|
| Codex CLI / App | 支持 MCP 的任意版本 |
| Draw.io | 桌面版或 [app.diagrams.net](https://app.diagrams.net) 网页版（用于查看/编辑输出） |
| Node.js | ≥ 18（MCP 服务运行需要） |

## 操作步骤

### 1. 安装 Draw.io MCP

在 Codex CLI 中添加 MCP 服务：

```bash
codex mcp add drawio -- npx -y @drawio/mcp-server@latest
```

验证服务已注册：

```bash
codex mcp list
```

### 2. 明确在 prompt 中调用 MCP

:::tip 关键点
Draw.io MCP 不会自动触发，你需要在 prompt 中**明确要求生成 Draw.io 格式的图**，否则 Codex 可能只会用 ASCII 或 Mermaid 输出。
:::

正确的 prompt 示例：

```text
请用 Draw.io MCP 帮我画一张系统架构图：
- 前端是 React SPA，通过 CDN 分发
- 后端是 Node.js API 网关，后面接 3 个微服务（用户、订单、支付）
- 数据库是 PostgreSQL 主从
- 消息队列用 Redis
输出 .drawio 文件，节点用合理的图标和颜色区分类型。
```

### 3. 查看与编辑

生成的 `.drawio` 文件可以：

- 用 Draw.io 桌面版打开。
- 上传到 [app.diagrams.net](https://app.diagrams.net) 在线编辑。
- 导出为 PNG/SVG/PDF。
- 嵌入到 Confluence、Notion 等平台。

### 4. 迭代修改

直接在同一会话中描述修改需求：

```text
把 PostgreSQL 改成 MySQL，并增加一个只读副本连接到报表服务。
```

Codex 会基于现有图进行增量修改，而不是重新生成。

## 验证方法

- ✅ 终端输出包含 `.drawio` 文件路径。
- ✅ 用 Draw.io 打开文件，节点和连线与描述一致。
- ✅ 导出 PNG 后清晰可读，无重叠或错位。
- ✅ 迭代修改后，之前的节点结构保持不变。

## 风险提醒

:::warning
- **图标语义**：AI 可能选错图标（比如把数据库画成云朵），复杂图建议人工校对一遍图标含义。
- **布局密度**：节点过多时自动布局可能拥挤，可在 Draw.io 中用「自动布局」功能重排。
- **版本兼容**：`.drawio` 格式向下兼容，但新特性可能旧版本打不开。
- **明确调用 MCP**：再次强调，prompt 中必须明确要求 Draw.io 格式，否则不会触发 MCP。
:::
