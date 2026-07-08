---
sidebar_position: 2
title: Node.js 运行环境
description: 安装 Node.js 并配置 npm 国内镜像——Codex CLI 的运行基础
---

# Node.js 运行环境

Codex CLI 基于 Node.js 运行，通过 npm 安装。Node.js 也是前端开发的必备环境。

## 为什么需要 Node.js

- **Codex CLI** — `npm install -g @openai/codex` 需要 Node.js ≥ 20
- **项目开发** — 前端项目（React/Vue/Next.js）、TypeScript、各种 CLI 工具
- **MCP 服务器** — 大部分 MCP 服务器通过 npx 运行

## 版本要求

| 组件 | 最低版本 | 推荐版本 |
|------|----------|----------|
| Node.js | 20.0 | **22 LTS** |
| npm | 10.0 | 随 Node.js 自带 |

:::warning
Codex CLI 要求 Node.js ≥ 20。建议直接安装 22 LTS（长期支持版），省去后续升级麻烦。
:::

## macOS 安装

### 方法一：Homebrew（推荐）

```bash
# 安装 Node.js 22 LTS
brew install node@22

# 验证
node --version
# v22.14.0

npm --version
# 10.9.2
```

### 方法二：nvm（需要多版本切换时）

如果你需要在不同项目间切换 Node.js 版本，使用 [nvm](https://github.com/nvm-sh/nvm)：

```bash
# 安装 nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# 如果 raw.githubusercontent.com 无法访问，使用镜像
curl -o- https://gh-proxy.org/https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash

# 重新加载 shell 配置
source ~/.zshrc

# 安装 Node.js 22 LTS
nvm install 22
nvm use 22
nvm alias default 22

# 验证
node --version
```

### Windows 补充

Windows 用户推荐：

1. 从 [Node.js 官网](https://nodejs.org) 下载 LTS 安装包
2. 或使用 [nvm-windows](https://github.com/coreybutler/nvm-windows)（Windows 版 nvm）
3. 国内下载可使用[淘宝镜像](https://registry.npmmirror.com/binary.html?path=node/)

## npm 国内镜像配置

国内直连 npm 官方源速度慢，建议切换镜像。

### 切换到淘宝镜像

```bash
# 设置淘宝 npmmirror 镜像
npm config set registry https://registry.npmmirror.com

# 验证
npm config get registry
# https://registry.npmmirror.com
```

### 使用 nrm 管理镜像源（推荐）

[nrm](https://github.com/Pana/nrm) 可以快速切换多个镜像源：

```bash
# 安装 nrm
npm install -g nrm

# 查看可用镜像
nrm ls

# 切换到淘宝镜像
nrm use taobao

# 测速
nrm test

# 需要发布时切回官方
nrm use npm
```

常用镜像源：

| 镜像 | 地址 |
|------|------|
| npm（官方） | `https://registry.npmjs.org` |
| npmmirror（淘宝） | `https://registry.npmmirror.com` |
| tencent | `https://mirrors.tencent.com/npm/` |

:::caution 发布 npm 包时
如果你的项目需要 `npm publish`，必须切回官方源：`nrm use npm`，淘宝镜像不支持发布。
:::

## 安装 Codex CLI

Node.js 和 npm 就绪后，安装 Codex CLI：

```bash
# 全局安装
npm install -g @openai/codex

# 验证
codex --version
```

如果安装缓慢，确认镜像源已切换到淘宝。

## 全局包管理

查看已安装的全局包：

```bash
npm list -g --depth=0
```

更新 Codex CLI：

```bash
npm update -g @openai/codex
```

卸载：

```bash
npm uninstall -g @openai/codex
```

## 常见问题

### `EACCES: permission denied`

macOS 上全局安装时遇到权限问题，不要用 `sudo`。推荐方案：

```bash
# 方案一：配置 npm 全局目录到用户目录下
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.zshrc
source ~/.zshrc

# 方案二：使用 nvm 管理的 Node.js（无需 sudo）
```

### `node: command not found`

检查 PATH 配置：

```bash
# Homebrew 安装的
echo 'export PATH="/opt/homebrew/bin:$PATH"' >> ~/.zshrc

# nvm 安装的
# nvm 会在 shell 配置中自动添加，检查 ~/.zshrc 中是否有 nvm 相关行
```

### 安装卡在 `idealTree`

npm 版本较旧导致。升级 npm：

```bash
npm install -g npm@latest
```

## 下一步

Node.js 安装完成后，继续安装 [Python](./python)（MCP 服务器和数据处理项目需要）。
