---
sidebar_position: 11
title: 配置文件
description: ~/.codex/config.json 配置项详解
---

# 配置文件

路径：`~/.codex/config.json`

```json
{
  "model": "gpt-4.1",
  "approvalMode": "suggest",
  "sandboxMode": false,
  "providers": {
    "openai": {
      "baseUrl": "https://api.openai.com/v1",
      "apiKey": "env:OPENAI_API_KEY"
    }
  }
}
```

## 字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `model` | string | 默认模型 |
| `approvalMode` | string | 审批模式：suggest / auto-edit / full-auto |
| `sandboxMode` | boolean | 是否启用沙箱 |
| `providers` | object | API 供应商配置 |
