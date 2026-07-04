---
sidebar_position: 4
title: 上下文管理
description: Codex 如何理解和管理项目上下文
---

# 上下文管理

Codex 自动读取以下信息构建上下文：

- 项目结构（文件树）
- 依赖配置（package.json、requirements.txt 等）
- 代码文件内容
- AGENTS.md 自定义指令

## AGENTS.md

在项目根目录创建 `AGENTS.md` 文件，写入项目规范、代码风格、特殊约定：

```markdown
# 本项目指南

- 使用 TypeScript strict 模式
- 测试框架：vitest
- 提交前必须运行 npm test
```
