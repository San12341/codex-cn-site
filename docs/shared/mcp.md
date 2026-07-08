---
sidebar_position: 4
title: MCP 集成
description: 通过 Model Context Protocol 扩展 Codex 的工具能力
---

# MCP 集成

[MCP（Model Context Protocol）](https://modelcontextprotocol.io) 是一个开放协议，让 Codex 连接外部工具和数据源。它在 CLI 和 App 中通用。

## MCP 是什么

MCP 让 Codex 超越内置的文件操作和命令执行能力，获得：

- **数据库查询** — 直接让 Codex 查询你的数据库
- **API 调用** — 调用内部或第三方 API
- **浏览器自动化** — 控制浏览器执行 Web 交互
- **自定义工具** — 任何你能封装为 MCP 服务器的能力

## 配置 MCP 服务器

在 `~/.codex/config.json` 中添加 MCP 服务器：

```json
{
  "mcp_servers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "ghp_..."
      }
    },
    "postgres": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://localhost/mydb"]
    }
  }
}
```

### 配置字段

| 字段 | 说明 |
|------|------|
| `command` | 启动 MCP 服务器的命令 |
| `args` | 命令参数数组 |
| `env` | 环境变量（如 API Token） |

## 常用 MCP 服务器

### GitHub

```json
{
  "github": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-github"],
    "env": { "GITHUB_TOKEN": "ghp_..." }
  }
}
```

让 Codex 能够创建 Issue、提交 PR、搜索代码等。

### PostgreSQL

```json
{
  "postgres": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://localhost/mydb"]
  }
}
```

让 Codex 直接查询数据库结构和数据。

### Filesystem

```json
{
  "filesystem": {
    "command": "npx",
    "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allowed/dir"]
  }
}
```

限制 Codex 只能访问指定目录。

## 在 CLI 中使用

配置完成后，Codex CLI 自动加载所有 MCP 服务器。启动后可直接使用：

```bash
codex "查看 GitHub 上这个项目的最新 Issue"
codex "查询数据库中有哪些用户表"
```

## 在 App 中使用

Codex App 同样自动加载 `config.json` 中的 MCP 配置。在线程中直接与 MCP 工具交互：

```
使用 GitHub 工具，查看最近的 5 个未关闭 Issue 并总结
```

## 安全提示

- MCP 服务器拥有你赋予的权限（如数据库访问、GitHub 操作）
- **不要在 config.json 中明文存储 Token**，建议使用环境变量引用
- 为 MCP 服务器配置最小必要权限
- 定期审查已配置的 MCP 服务器列表

## 自定义 MCP 服务器

你可以用 TypeScript 或 Python 编写自定义 MCP 服务器，封装任意工具：

```typescript
// 基于 @modelcontextprotocol/sdk
import { Server } from '@modelcontextprotocol/sdk/server';

const server = new Server({
  name: 'my-tools',
  version: '1.0.0',
});

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'my_tool',
      description: '描述你的工具',
      inputSchema: { type: 'object', properties: { /* ... */ } },
    },
  ],
}));
```

详细开发指南参考 [MCP 官方文档](https://modelcontextprotocol.io)。
