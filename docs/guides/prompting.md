---
sidebar_position: 1
title: 提示词工程
description: 如何写出高效的 Codex 提示词
---

# 提示词工程

## 基本原则

### 1. 明确目标

```bash
# ❌ 模糊
codex "看看代码"

# ✅ 明确
codex "检查 src/utils.ts 中的函数是否有类型错误，并列出所有问题"
```

### 2. 提供上下文

```bash
codex "这是基于 Express 的后端项目。请给 routes/users.ts 添加输入验证，使用 zod 库"
```

### 3. 分步骤

```bash
codex "1. 阅读 package.json 了解依赖  2. 找到测试文件  3. 给 utils.ts 补充单元测试"
```

## 高级技巧

### 指定输出格式

```bash
codex "以表格形式列出所有 TODO 注释的位置和内容"
```

### 链式任务

```bash
codex "先修复所有 TypeScript 编译错误，然后运行测试，最后总结修改"
```

## 最佳实践

- **在项目根目录运行**：让 Codex 能读取完整项目结构
- **使用 AGENTS.md**：固化项目规范
- **从 suggest 开始**：确认建议合理后再切换到 auto-edit
