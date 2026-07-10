---
sidebar_position: 3
title: 配置文件
description: Codex CLI 与 App 通用的 TOML 配置文件和选项
---

# 配置文件

Codex 使用 **TOML** 配置文件管理行为。CLI 和 App 共享同一套配置体系。

## 配置文件位置

| 平台 | 路径 |
|------|------|
| macOS/Linux | `~/.codex/config.toml` |
| Windows | `%USERPROFILE%\.codex\config.toml` |

可通过环境变量 `CODEX_HOME` 自定义 `.codex` 目录位置。

## 最小示例

```toml
model = "gpt-5.5"                    # 默认模型
approval_policy = "auto-edit"        # suggest | auto-edit | full-auto
sandbox_mode = "workspace-write"     # read-only | workspace-write | danger-full-access
```

将上述内容保存到 `~/.codex/config.toml` 即可生效。

## 完整示例

```toml
# ── 模型 ──
model = "gpt-5.5"
model_provider = "openai"            # 供应商名，对应 [model_providers.xxx]

# ── 行为策略 ──
approval_policy = "auto-edit"        # 审批模式
sandbox_mode = "workspace-write"     # 沙箱隔离级别
instructions = "You are a helpful coding assistant."

# ── 供应商配置 ──
[model_providers.openai]
name = "OpenAI"
base_url = "https://api.openai.com/v1"
env_key = "OPENAI_API_KEY"           # 从环境变量读取密钥

# ── MCP 服务器 ──
[mcp_servers.my-server]
command = "npx"
args = ["-y", "@some/mcp-server"]
```

## 字段速查表

| 字段 | 类型 | 说明 |
|------|------|------|
| `model` | string | 默认模型 |
| `model_provider` | string | 供应商名称，对应 `[model_providers.xxx]` |
| `approval_policy` | string | 审批模式：`suggest` / `auto-edit` / `full-auto` |
| `sandbox_mode` | string | 沙箱级别：`read-only` / `workspace-write` / `danger-full-access` |
| `instructions` | string | 全局系统提示 |
| `model_providers` | table | API 供应商配置 |
| `mcp_servers` | table | MCP 服务器配置 |

## 核心字段详解

### model

选择 AI 模型，常用选项：

| 模型 | 特点 |
|------|------|
| `gpt-5.5` | 最新旗舰模型（推荐） |
| `o4-mini` | 快速、经济 |
| `o3` | 更强推理能力 |
| `codex-mini-latest` | 最新 Codex 优化模型 |

### approval_policy

控制 Codex 执行操作的自主程度：

- `"suggest"` — 所有操作需确认
- `"auto-edit"` — 文件编辑自由，命令需确认
- `"full-auto"` — 全自动执行

详见 [安全沙箱](./sandbox)。

### sandbox_mode

控制沙箱隔离级别：

- `"read-only"` — 只读模式
- `"workspace-write"` — 允许写入工作区目录
- `"danger-full-access"` — 完全访问（谨慎使用）

### instructions

全局系统提示，对所有会话生效。项目级别的自定义指令使用 `AGENTS.md`。

### mcp_servers

配置 MCP（Model Context Protocol）服务器，扩展 Codex 的工具能力。详见 [MCP 集成](./mcp)。

## 项目级配置

在项目根目录创建 `AGENTS.md` 文件，为特定项目自定义 Codex 的行为：

```markdown
# Project Instructions

This is a TypeScript + React project.

- Use functional components with hooks
- Follow the existing code style (Prettier config)
- Tests use Vitest
- Database migrations go in /migrations
```

CLI 和 App 都会自动读取项目目录中的 `AGENTS.md`。

## 环境变量

除了配置文件，部分行为可通过环境变量控制：

| 变量 | 说明 |
|------|------|
| `OPENAI_API_KEY` | API 密钥 |
| `OPENAI_BASE_URL` | 自定义 API 端点（兼容第三方） |
| `HTTPS_PROXY` | 网络代理 |
| `CODEX_HOME` | 自定义 `.codex` 目录位置 |

## 配置优先级

从高到低：

1. 命令行参数（如 `codex --model gpt-5.5`）
2. 环境变量
3. `~/.codex/config.toml`
4. 默认值

## 详细参考

完整的配置项列表详见 [CLI 配置参考](../cli/configuration)。
