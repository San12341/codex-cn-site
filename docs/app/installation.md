---
sidebar_position: 2
title: 安装指南
description: 下载并安装 Codex App（macOS / Windows）
---

# 安装指南

Codex App 支持 **macOS** 和 **Windows**。Linux 版本正在开发中。

## macOS 安装

### 1. 下载

根据你的 Mac 芯片选择对应版本：

- **Apple Silicon（M1/M2/M3/M4）** — 下载 Apple Silicon 版本
- **Intel 芯片** — 下载 Intel 版本

> 不确定芯片类型？点击菜单栏  → 按住 Option 键点击「概览」，查看「芯片」信息。

### 2. 安装

下载完成后，打开 `.dmg` 文件，将 Codex 拖入「应用程序」文件夹。

首次打开时，macOS 可能提示「无法验证开发者」。前往 **系统设置 → 隐私与安全性**，点击「仍要打开」即可。

### 3. 登录

打开 Codex App，使用以下任一方式登录：

- **ChatGPT 账号**（推荐）— Plus / Pro / Business / Edu / Enterprise 计划均包含 Codex 使用额度
- **OpenAI API Key** — 部分功能可能受限

## Windows 安装

### 1. 下载

从官网下载 Codex App for Windows 安装程序。

### 2. 安装

运行下载的安装包，按照向导完成安装。

Windows 版本支持两种运行模式：

- **原生模式** — 使用 PowerShell 和 Windows 原生沙箱，推荐大多数用户
- **WSL2 模式** — 在 Windows Subsystem for Linux 2 中运行，适合需要 Linux 工具链的项目

### 3. 企业部署

企业用户可通过 Microsoft Store 私有目录进行批量部署，详见 [Windows 文档](./windows)。

## 首次使用

### 选择项目

登录后，选择一个项目文件夹让 Codex 工作：

- 如果你之前用过 Codex CLI 或 IDE 插件，会看到历史项目列表
- 也可以选择新的文件夹作为项目

### 发送第一条消息

选择项目后，确保模式选择为 **Local**，然后输入你的指令：

```
介绍一下这个项目
```

```
检查 src/ 目录下的函数是否有类型错误，并列出所有问题
```

## 系统要求

| 要求 | 最低版本 |
|------|----------|
| macOS | 12.0 (Monterey) 或更高 |
| Windows | Windows 10 或更高 |
| 磁盘空间 | 500 MB |
| 内存 | 8 GB（推荐 16 GB） |

## 国内网络注意事项

由于 Codex 需要连接 OpenAI 服务器：

1. **网络代理** — 确保你的代理工具（如 Clash）已开启全局或规则模式
2. **API 访问** — 如果使用 API Key，确保网络能访问 `api.openai.com`
3. **ChatGPT 登录** — 使用 ChatGPT 账号登录需要能访问 `chatgpt.com`
