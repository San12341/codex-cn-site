---
sidebar_position: 1
title: Codex App 概览
description: Codex 桌面应用——专注的本地 AI 编程工作台
---

# Codex App 概览

**Codex App** 是 OpenAI 推出的桌面端 AI 编程应用，为开发者提供可视化、多线程并行的编程体验。它内置 Git Worktree 支持、自动化任务和完整的 Git 集成，让你在多个项目间高效切换。

与终端中的 [Codex CLI](../cli/getting-started) 不同，Codex App 提供完整的图形界面——你可以同时管理多个编程线程、可视化查看代码变更、运行后台自动化任务。

## 核心特性

- **多线程并行** — 在一个窗口中跨多个项目运行任务，互不干扰
- **Worktree 隔离** — 基于 Git Worktree 让每个线程在独立工作目录中运行
- **自动化任务** — 定时执行代码审查、测试、报告等重复性任务
- **内置浏览器** — 在应用内预览 Web 应用并添加可视化评论
- **变更审查** — 可视化 Diff 面板，精确控制保留哪些改动
- **Skills 支持** — 与 CLI 相同的 Agent Skills 体系

## 支持平台

| 平台 | 状态 |
|------|------|
| macOS（Apple Silicon） | 已发布 |
| macOS（Intel） | 已发布 |
| Windows | 已发布 |
| Linux | 开发中（可订阅通知） |

## CLI vs App：选哪个？

| 特性 | Codex CLI | Codex App |
|------|-----------|-----------|
| 运行环境 | 终端 | 桌面窗口 |
| 多线程并行 | 需手动开多个终端 | 原生支持 |
| 可视化 Diff | 无 | 内置审查面板 |
| Worktree 管理 | 手动 | 一键创建 |
| 自动化任务 | 通过脚本/cron | 内置定时调度 |
| 应用内浏览器 | 无 | 有 |
| 适合人群 | 熟悉终端的开发者 | 偏好 GUI 的开发者 |

两者共享相同的底层引擎——认证、沙箱安全、MCP 工具、Agent Skills 均通用。你可以根据场景混用。

## 下一步

- [安装 Codex App](./installation)
- [了解完整功能](./features)
- [使用 Worktree 并行工作](./worktrees)
