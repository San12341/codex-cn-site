---
sidebar_position: 9
title: 本地环境
description: 为 Worktree 配置 setup 脚本和常用操作
---

# 本地环境

本地环境（Local Environments）让你为 Worktree 配置初始化脚本和常用操作。因为 Worktree 运行在与主目录不同的路径下，可能缺少依赖或未提交的文件，setup 脚本可以自动完成环境准备。

## 配置位置

在 **Codex App Settings** 面板中配置本地环境。配置存储在项目根目录的 `.codex` 文件夹中，可以提交到 Git 仓库与团队共享。

:::tip 多项目仓库
如果你的仓库包含多个项目，打开包含共享 `.codex` 文件夹的项目目录。
:::

## Setup 脚本

Setup 脚本在 Worktree 创建后自动运行，用于配置环境：

```json
{
  "setup": {
    "default": "npm install && npm run build",
    "macos": "brew install some-dependency && npm install",
    "linux": "apt-get install -y some-dependency && npm install",
    "windows": "npm install"
  }
}
```

| 字段 | 说明 |
|------|------|
| `default` | 默认 setup 命令（所有平台） |
| `macos` | macOS 专用 setup（覆盖 default） |
| `linux` | Linux 专用 setup |
| `windows` | Windows 专用 setup |

### 常见用例

```json
{
  "setup": {
    "default": "npm install && npx prisma generate"
  }
}
```

```json
{
  "setup": {
    "default": "pip install -r requirements.txt"
  }
}
```

## Actions（常用操作）

Actions 是你可以在项目中快速执行的常用命令，无需手动在终端中输入：

```json
{
  "actions": {
    "lint": "npm run lint",
    "test": "npm test",
    "format": "prettier --write ."
  }
}
```

这些操作会出现在 Codex App 的快速操作菜单中，方便你和 Codex 在线程中调用。

## 团队共享

将 `.codex` 配置目录提交到 Git 仓库后：

- 团队成员拉取代码后自动获得相同的本地环境配置
- 新成员的 Worktree 会自动运行 setup 脚本
- 保证所有人的开发环境一致性
