---
sidebar_position: 2
title: 认证方式
description: 使用 ChatGPT 账号或 API Key 登录 Codex
---

# 认证方式

Codex 支持两种认证方式，在 CLI 和 App 中通用。

## ChatGPT 账号登录（推荐）

使用 ChatGPT Plus / Pro / Business / Edu / Enterprise 计划登录，无需单独配置 API Key。

### CLI

```bash
codex
# 选择 "Sign in with ChatGPT"
```

### App

打开应用后，选择「Sign in with ChatGPT」。

### 优势

- 使用现有 ChatGPT 订阅额度，无需额外付费
- 包含 Codex 全部功能
- 简化的 OAuth 登录流程

## API Key 登录

使用 OpenAI API Key 认证，按 Token 使用量计费。

### CLI

```bash
# 设置环境变量
export OPENAI_API_KEY="sk-..."

# 或在配置文件中设置
# ~/.codex/config.json
{
  "api_key": "sk-..."
}

# 启动
codex
```

### App

在登录界面选择「Use API Key」，输入你的 Key。

### 限制

使用 API Key 时，以下功能可能不可用：

- 部分自动化特性
- Cloud 相关功能
- 团队协作功能

## 切换认证方式

可以随时在设置中切换：

```bash
# CLI: 清除登录状态
codex auth logout

# 重新登录选择其他方式
codex
```

## 国内用户注意事项

### ChatGPT 账号登录

确保网络能访问 `chatgpt.com`。如果使用代理：

```bash
# 设置代理环境变量（CLI）
export HTTPS_PROXY=http://127.0.0.1:7890
```

### API Key 访问

确保网络能访问 `api.openai.com`。国内直连可能不稳定，建议配置代理。

## 安全提示

- **不要将 API Key 提交到代码仓库**
- 使用 `.env` 文件管理密钥，并在 `.gitignore` 中排除
- 定期在 OpenAI Dashboard 中轮换 Key
- 如果 Key 泄露，立即在 Dashboard 撤销
