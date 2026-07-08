---
sidebar_position: 4
title: 自动化工作流
description: 使用 Codex 实现代码审查、CI/CD 集成等自动化任务
---

# 自动化工作流

## 代码审查

```bash
# 审查当前 git diff
codex "审查当前的 git diff，检查安全问题和最佳实践" --approval-mode suggest
```

## CI/CD 集成

在 GitHub Actions 中使用 Codex：

```yaml
- name: AI Code Review
  run: |
    npm install -g @openai/codex
    codex "审查 PR 的改动，生成审查意见" --quiet
```

## 批量任务

```bash
# 给所有 .ts 文件添加类型注释
codex "遍历 src/ 下所有 .ts 文件，为导出的函数添加 JSDoc 类型注释"
```
