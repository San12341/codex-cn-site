---
sidebar_position: 3
title: 配置参考
description: Codex CLI 的模型、审批模式、沙箱与配置文件详解
---

# 配置参考

## API Key 配置

```bash
# OpenAI
export OPENAI_API_KEY=sk-...

# 或使用兼容 API
export OPENAI_BASE_URL=https://your-proxy.com/v1
export OPENAI_API_KEY=your-key
```

## 模型选择

```bash
codex --model gpt-4.1
codex --model o4-mini
```

## 审批模式

Codex 提供三种审批模式控制 AI 的自主程度：

| 模式 | 说明 | 适用场景 |
|------|------|---------|
| `suggest`（默认） | 只建议，不执行 | 谨慎使用、代码审查 |
| `auto-edit` | 自动修改文件，执行命令需确认 | 日常开发 |
| `full-auto` | 全自动（沙箱内） | 信任的自动化任务 |

```bash
codex --approval-mode auto-edit
codex --approval-mode full-auto
```

## 配置文件

`~/.codex/config.toml`：

```toml
model = "gpt-5.5"
approval_policy = "auto-edit"        # suggest | auto-edit | full-auto
sandbox_mode = "workspace-write"     # read-only | workspace-write | danger-full-access
```

## 国内 API 中转

如果直连 OpenAI 网络不通，可使用兼容 API：

```bash
export OPENAI_BASE_URL=https://your-relay.com/v1
export OPENAI_API_KEY=your-relay-key
```

常见的兼容服务包括 DeepSeek、Kimi（Moonshot）、GLM 等，它们提供 OpenAI 兼容接口。
