---
sidebar_position: 3
title: MCP 集成
description: 通过 Model Context Protocol 扩展 Codex 的工具能力
---

# MCP 集成

## 什么是 MCP

[Model Context Protocol](https://modelcontextprotocol.io) 是一个开放标准，允许 AI 应用连接外部工具、数据源和 API。

## 配置 MCP Server

在 Codex 配置文件中添加 MCP Server：

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/dir"]
    },
    "github": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "ghp_xxx"
      }
    }
  }
}
```

## 常用 MCP Server

| Server | 用途 |
|--------|------|
| filesystem | 文件系统访问 |
| github | GitHub API 操作 |
| postgres | 数据库查询 |
| puppeteer | 浏览器自动化 |
| slack | Slack 消息 |

## 使用场景

- **数据库助手**：连接 PostgreSQL，用自然语言查询数据
- **DevOps 自动化**：连接 Kubernetes/Docker API
- **文档搜索**：连接 Notion/Confluence
