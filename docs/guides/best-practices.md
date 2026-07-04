---
sidebar_position: 5
title: 最佳实践
description: 高效使用 Codex CLI 的经验和技巧
---

# 最佳实践

## 安全第一

1. **从 suggest 模式开始**：确认 AI 的建议是否合理
2. **重要项目用 auto-edit**：自动改文件，但命令需确认
3. **full-auto 只用于可丢弃环境**：Docker 容器或临时目录

## 高效提示词

- **明确文件路径**：`"修改 src/utils/format.ts"`
- **描述预期效果**：`"让函数返回值包含错误状态"`
- **给约束条件**：`"不引入新依赖"`

## 上下文管理

- 大型项目使用 `.codexignore` 排除无关文件
- 在 `AGENTS.md` 中写清楚技术栈和规范
- 复杂任务拆分成多步

## 团队协作

- 将 `AGENTS.md` 纳入 git 版本控制
- 统一团队配置（`.codex/config.json`）
- 使用 MCP Server 共享工具
