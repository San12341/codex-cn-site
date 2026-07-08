---
sidebar_position: 5
title: Agent Skills
description: Codex 的技能系统——可复用的编程能力和工作流
---

# Agent Skills

Skills（技能）是 Codex 的可复用能力系统。它允许你为特定任务或工作流定义结构化的指令、工具和上下文，在 CLI、App 和 IDE 插件中通用。

## Skills 是什么

一个 Skill 是一组指令和资源的集合，告诉 Codex 如何完成特定类型的任务。比如：

- **代码审查 Skill** — 定义审查标准、检查项和输出格式
- **测试生成 Skill** — 指定测试框架、覆盖率和命名规范
- **部署 Skill** — 包含构建步骤、部署流程和回滚策略

## 与 MCP 的区别

| | Skills | MCP |
|--|--------|-----|
| 本质 | 指令 + 上下文 | 外部工具服务器 |
| 作用 | 告诉 Codex **怎么做** | 让 Codex **能做什么** |
| 形式 | Markdown 文件 + 资源 | 运行中的进程 |
| 使用 | 按需自动激活 | 始终在线 |

Skills 和 MCP 可以配合使用——Skill 中可以引用 MCP 工具。

## 创建 Skill

在项目或全局 `.codex/skills/` 目录下创建 Skill：

```
.codex/skills/
├── code-review/
│   ├── SKILL.md          # 技能定义
│   └── checklist.md       # 引用资源
├── test-generation/
│   └── SKILL.md
└── deploy/
    ├── SKILL.md
    └── scripts/
        └── deploy.sh
```

### SKILL.md 示例

```markdown
---
name: code-review
description: 按照团队标准审查代码变更
triggers:
  - "审查代码"
  - "code review"
  - "检查变更"
---

# 代码审查技能

## 审查流程

1. 获取所有未提交的变更
2. 逐文件分析以下维度：
   - 代码正确性
   - 安全风险
   - 性能影响
   - 可读性
3. 按 blocker / warning / suggestion 分级输出

## 检查清单

参考 @checklist.md 中的完整检查清单。
```

## 使用 Skill

### CLI

Codex CLI 自动发现可用 Skills。当你的指令匹配 Skill 的触发条件时，Skill 会被自动激活：

```bash
codex "审查代码"  # 自动激活 code-review Skill
```

也可以显式指定：

```bash
codex --skill code-review "检查最近的提交"
```

### App

在 Codex App 中，点击侧边栏的 **Skills** 查看、浏览和搜索所有可用技能。

在线程中，Skills 自动激活或通过指令触发：

```
使用 test-generation 技能为 src/utils.ts 生成测试
```

## Skills + 自动化

在 Codex App 中，Skills 与 [自动化](../app/automations) 结合可以实现强大的定时工作流：

1. 创建一个代码审查 Skill
2. 配置自动化每天运行该 Skill
3. 结果自动进入 Triage 收件箱

## 团队共享

将 `.codex/skills/` 目录提交到 Git 仓库：

- 团队成员自动获得相同的 Skills
- 新成员无需额外配置
- Skills 随项目演进、版本化管理

## 官方 Skills

OpenAI 和社区提供了一些预置 Skills，可在 GitHub 上找到。安装方式通常是将 Skill 目录复制到 `.codex/skills/` 下。
