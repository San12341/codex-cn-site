---
sidebar_position: 1
title: Git 版本控制
description: 安装 Git 并配置国内加速——Codex 的代码管理基础
---

# Git 版本控制

Git 是 Codex 生态的基础。无论是 Codex CLI 的安装、代码管理，还是 Codex App 的 Worktree 和自动化功能，都依赖 Git。

## 为什么需要 Git

- **Codex CLI** — 通过 npm 安装，但你的项目需要 Git 进行版本管理
- **Codex App** — Worktree、变更审查、自动化功能都基于 Git 仓库
- **日常开发** — 代码提交、分支管理、协作

## macOS 安装

### 方法一：Xcode Command Line Tools（推荐）

macOS 自带 Git，但版本较旧。安装完整的命令行工具即可：

```bash
xcode-select --install
```

弹出对话框后点击「安装」，等待完成。

验证安装：

```bash
git --version
# git version 2.39.3 (Apple Git-106)
```

### 方法二：Homebrew（获取最新版）

如果你已安装 [Homebrew](https://brew.sh)：

```bash
brew install git
```

验证：

```bash
git --version
# git version 2.47.1
```

### Windows 补充

Windows 用户推荐安装 [Git for Windows](https://git-scm.com/download/win)，它自带 Git Bash 终端。如果下载慢，可以使用[淘宝镜像](https://registry.npmmirror.com/binary.html?path=git-for-windows/)。

## 初始配置

安装完成后，设置你的身份信息：

```bash
git config --global user.name "你的名字"
git config --global user.email "your@email.com"
```

查看当前配置：

```bash
git config --list
```

## 国内加速配置

### 1. GitHub 克隆加速

国内直连 GitHub 经常超时。推荐以下方案：

#### 方案一：使用镜像站（适合 clone 公开仓库）

```bash
# 将 github.com 替换为镜像地址
git clone https://gh-proxy.org/https://github.com/openai/codex.git
```

常用镜像站（可用性会变化，选择能用的即可）：

| 镜像站 | 用法 |
|--------|------|
| gh-proxy.org | `https://gh-proxy.org/https://github.com/...` |
| ghproxy.net | `https://ghproxy.net/https://github.com/...` |

#### 方案二：配置 Git 代理（适合有代理工具的用户）

如果你使用 Clash 等代理工具：

```bash
# 设置 Git 走 HTTP 代理（端口改为你的代理端口）
git config --global http.proxy http://127.0.0.1:7890
git config --global https.proxy http://127.0.0.1:7890

# 取消代理
git config --global --unset http.proxy
git config --global --unset https.proxy
```

#### 方案三：SSH 协议（更稳定）

配置 SSH Key 后使用 SSH 地址克隆：

```bash
# 生成 SSH Key
ssh-keygen -t ed25519 -C "your@email.com"

# 将公钥添加到 GitHub
# ~/.ssh/id_ed25519.pub 的内容粘贴到 GitHub Settings → SSH Keys
cat ~/.ssh/id_ed25519.pub

# 测试连接
ssh -T git@github.com

# 使用 SSH 地址克隆
git clone git@github.com:openai/codex.git
```

### 2. GitHub 推送加速

推送代码时同样可能超时。SSH 协议通常比 HTTPS 更稳定，推荐日常使用 SSH。

如果使用 HTTPS 且有代理：

```bash
# 代理配置已在上面给出
git push origin main
```

## 验证安装

```bash
# 检查 Git 版本
git --version

# 检查配置
git config user.name
git config user.email

# 测试克隆（使用代理或镜像）
git clone https://gh-proxy.org/https://github.com/openai/codex.git /tmp/test-codex
ls /tmp/test-codex
rm -rf /tmp/test-codex
```

## 常见问题

### `xcode-select: error: command line tools are already installed`

说明已安装。运行 `softwareupdate --install -a` 更新到最新版本。

### `git clone` 超时

使用上面提到的镜像站或代理方案。SSH 协议通常更稳定。

### `SSL certificate problem`

关闭 SSL 验证（不推荐，仅临时使用）：

```bash
git config --global http.sslVerify false
```

更好的方案是更新 CA 证书：

```bash
# macOS
brew install ca-certificates
```

## 下一步

Git 安装完成后，继续安装 [Node.js](./nodejs)（Codex CLI 依赖）。
