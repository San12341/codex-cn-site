---
sidebar_position: 2
title: 安装指南
description: 在 macOS、Linux、Windows 上安装 Codex CLI 的完整指南
---

# 安装指南

## macOS

### Homebrew（推荐）

```bash
brew install codex
```

### npm

```bash
npm install -g @openai/codex
```

## Linux

```bash
npm install -g @openai/codex
```

### 国内加速

```bash
npm install -g @openai/codex --registry=https://registry.npmmirror.com
```

## Windows

### 方式一：WSL2（推荐）

Windows 用户建议使用 WSL2，体验与 Linux 一致：

```powershell
wsl --install
```

在 WSL 内安装 Node.js 和 Codex。

### 方式二：原生 PowerShell

```powershell
npm install -g @openai/codex
```

## 验证安装

```bash
codex --version
codex --help
```

## 安装后配置

安装完成后，请参阅 [配置参考](./configuration.md) 设置 API Key 和模型。
