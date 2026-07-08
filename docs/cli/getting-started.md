---
sidebar_position: 1
title: 快速开始
description: 5 分钟内安装并运行 Codex CLI
---

# 快速开始

**Codex CLI** 是 OpenAI 开源的 AI 编程命令行工具。它在你的终端中原生运行，能理解项目上下文、生成代码、修复 bug、运行测试。

## 系统要求

- **Node.js** ≥ 20（推荐 22 LTS）
- **操作系统**：macOS、Linux、Windows（WSL2 推荐）
- **OpenAI API Key**（或兼容的第三方 API）

## 1. 安装

```bash
# npm
npm install -g @openai/codex

# 或 Homebrew（macOS/Linux）
brew install codex
```

### 国内加速安装

npm 默认源在国内较慢，可使用镜像：

```bash
npm install -g @openai/codex --registry=https://registry.npmmirror.com
```

## 2. 配置 API Key

```bash
export OPENAI_API_KEY=sk-your-key-here
```

或写入 shell 配置文件（`~/.bashrc` / `~/.zshrc`）永久生效。

## 3. 运行

```bash
# 进入项目目录
cd your-project

# 交互模式
codex

# 直接执行
codex "解释这个项目的架构"

# 让它修改代码
codex "给 utils.ts 添加输入验证"
```

## 下一步

- [安装指南](./installation.md) — 详细的环境配置
- [配置参考](./configuration.md) — 模型、审批模式、沙箱
- [CLI 命令参考](./cli-reference.md)
