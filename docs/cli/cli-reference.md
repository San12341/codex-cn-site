---
sidebar_position: 10
title: CLI 命令参考
description: Codex CLI 完整命令和选项列表
---

# CLI 命令参考

## 基本用法

```bash
codex [prompt] [options]
```

## 常用选项

| 选项 | 说明 | 默认值 |
|------|------|--------|
| `-m, --model` | 模型名称 | gpt-5.5 |
| `--approval-mode` | 审批模式 | suggest |
| `--sandbox` | 启用沙箱 | false |
| `-c, --config` | 配置文件路径 | ~/.codex/config.toml |
| `--full-context` | 发送完整项目上下文 | false |
| `-q, --quiet` | 静默模式 | false |

## 示例

```bash
# 交互模式
codex

# 单次执行
codex "修复 src/index.ts 的类型错误"

# 指定模型
codex -m o4-mini "优化这段代码"

# 全自动模式
codex --approval-mode full-auto "添加单元测试"
```
