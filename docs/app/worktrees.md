---
sidebar_position: 4
title: Worktree 工作树
description: 使用 Git Worktree 让 Codex 在隔离环境中并行工作
---

# Worktree 工作树

Worktree 让 Codex 在同一个项目中并行运行多个独立任务，互不干扰。这是 Codex App 最强大的特性之一。

## 什么是 Worktree

Worktree 基于 [Git Worktree](https://git-scm.com/docs/git-worktree) 实现。它允许你为同一个仓库创建多个独立的工作目录（"checkout"），每个目录有完整的文件副本，但共享同一份 Git 元数据（`.git` 目录）。

### 术语

| 术语 | 含义 |
|------|------|
| **Local checkout** | 你创建的原始仓库目录 |
| **Worktree** | 从 Local checkout 创建的 Git 工作树 |
| **Handoff** | 在 Local 和 Worktree 之间移动线程的流程，Codex 自动处理 Git 操作 |

## 为什么用 Worktree

- **并行工作** — Codex 在 Worktree 中工作时，你可以在 Local 中继续编辑
- **后台队列** — 排队后台任务，前台保持专注
- **安全隔离** — Worktree 中的改动不会影响你当前的工作目录
- **灵活切换** — 随时将线程移回 Local 进行检查、测试或直接协作

## 创建 Worktree 线程

### 前提条件

项目必须是 Git 仓库。非 Git 项目中，线程直接在项目目录中运行。

### 步骤

1. 在新线程视图中，composer 下方选择 **Worktree**
2. （可选）选择一个 [本地环境](./local-environments) 来运行 setup 脚本
3. 选择起始分支 — 可以是 `master`、功能分支、或当前分支（含未暂存改动）
4. 输入指令并提交

Codex 会基于你选择的分支自动创建 Git Worktree。默认在 **detached HEAD** 模式下工作。

## 与 Local 之间切换

线程运行过程中可以在线程模式之间切换（Handoff）：

- **Worktree → Local** — 将改动带回主工作目录
- **Local → Worktree** — 将工作隔离到独立目录

Codex 会自动处理所需的 Git 操作（创建分支、暂存、恢复等）。

## 自动化与 Worktree

[自动化任务](./automations) 默认运行在专用的后台 Worktree 中，确保不影响你的本地工作。

在非 Git 项目中，自动化直接在项目目录中运行。

## 与 CLI 的区别

| 操作 | Codex CLI | Codex App |
|------|-----------|-----------|
| 创建 worktree | 手动 `git worktree add` | 一键选择 Worktree 模式 |
| 切换模式 | 退出重启 session | 线程内无缝切换 |
| 自动化后台 worktree | 无 | 内置支持 |
