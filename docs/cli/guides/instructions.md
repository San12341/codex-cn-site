---
sidebar_position: 2
title: 自定义指令
description: 使用 AGENTS.md 和系统提示定制 Codex 行为
---

# 自定义指令

## AGENTS.md

在项目根目录创建 `AGENTS.md`，Codex 会自动读取并遵循其中的规范。

```markdown
# 项目指南

## 技术栈
- 前端：Next.js 15 + React 19
- 后端：FastAPI + Python 3.12
- 数据库：PostgreSQL + Prisma

## 代码风格
- 使用 TypeScript strict 模式
- 函数必须有 JSDoc 注释
- 禁止使用 any 类型

## 测试
- 运行 `npm run test` 执行前端测试
- 运行 `pytest tests/` 执行后端测试
- 提交前必须全部通过

## 禁止
- 不要修改 migrations/ 目录
- 不要安装新依赖
```

## 多级配置

Codex 支持在子目录放置 `AGENTS.md`，对不同模块应用不同规范。
