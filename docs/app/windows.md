---
sidebar_position: 10
title: Windows 平台
description: Codex App for Windows 的原生沙箱与 PowerShell 支持
---

# Windows 平台

Codex App for Windows 提供完整的桌面端 AI 编程体验，支持核心工作流：Worktree、自动化、Git 功能、应用内浏览器、插件和 Skills。

## 运行模式

### 原生模式（推荐）

使用 **PowerShell** 和 **Windows 原生沙箱**运行，适合大多数 Windows 用户。

特点：
- 原生 Windows 体验，无需额外配置
- Windows 沙箱提供安全隔离
- PowerShell 作为默认 shell
- 兼容 Windows 路径和工具链

### WSL2 模式

在 [Windows Subsystem for Linux 2](https://learn.microsoft.com/en-us/windows/wsl/) 中运行，适合需要 Linux 工具链的项目。

特点：
- 完整的 Linux 环境
- Bash 作为默认 shell
- 兼容 Linux 工具链（Make、Docker 等）
- 需要 WSL2 已安装并配置

## 安装

1. 从官网下载 Codex App for Windows
2. 运行安装程序
3. 按照向导完成安装
4. 打开 Codex 并登录

## 企业部署

企业用户可通过 **Microsoft Store 私有目录**进行批量部署：

1. 管理员在 Microsoft Store for Business 中获取应用包
2. 通过 MDM 或组策略分发到终端
3. 用户无需手动下载

## 平台差异

大部分功能在 macOS 和 Windows 上表现一致。少数差异：

| 功能 | macOS | Windows |
|------|-------|---------|
| 沙箱实现 | macOS 原生沙箱 | Windows 沙箱 / WSL2 |
| Shell | Zsh / Bash | PowerShell |
| 快捷键 | Cmd 系 | Ctrl 系 |
| 文件路径 | Unix 风格 | Windows 风格 |

## 常见问题

### 沙箱权限不足

如果 Codex 在 Windows 沙箱中无法访问某些文件或目录：

1. 检查 Windows 安全中心的文件夹访问限制
2. 在 Settings 中为项目添加允许列表
3. 考虑切换到 WSL2 模式

### WSL2 连接问题

确保 WSL2 已正确安装并运行：

```powershell
wsl --status
wsl --update
```
