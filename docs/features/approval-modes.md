---
sidebar_position: 2
title: 审批模式
description: 控制 Codex 的自主执行程度
---

# 审批模式

## suggest（默认）

AI 只提供代码建议和说明，不修改文件、不执行命令。

```bash
codex --approval-mode suggest
```

## auto-edit

AI 自动修改文件，但执行 shell 命令（如 `npm install`）时需要你确认。

```bash
codex --approval-mode auto-edit
```

## full-auto

AI 在沙箱中全自动执行，包括修改文件和运行命令。适合信任的自动化任务。

```bash
codex --approval-mode full-auto
```

:::caution
`full-auto` 模式下 AI 会自动执行命令。请确保在沙箱或可丢弃的环境中运行。
:::
