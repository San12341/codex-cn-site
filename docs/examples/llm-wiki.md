---
sidebar_position: 8
title: LLM Wiki：搭建 AI 知识库
description: 基于 Karpathy 理念的 LLM Wiki 知识管理
---

# LLM Wiki：搭建 AI 知识库

## 背景

[Andrej Karpathy](https://karpathy.ai/) 曾提出一个理念：用 Wiki 的形式构建个人 AI 知识库——原始资料、结构化 Wiki、可查询的 Schema 三层共存，既保留可追溯的原始素材，又有高层抽象的知识网络。配合 Obsidian + Codex，你可以把这套理念落地为自己的 LLM 知识管理系统。

适用场景：

- AI/ML 研究者整理论文与笔记
- 技术团队构建内部知识库
- 个人学习者建立长期积累的知识网络
- 把散落的收藏夹、笔记、截图整理成可查询的结构

## 环境

| 依赖 | 要求 |
|------|------|
| Obsidian | 最新稳定版 |
| Obsidian Web Clipper | 浏览器扩展 |
| Codex CLI | 用于整理、入库、生成 Schema |
| Python（可选） | 用于批量处理脚本 |

## 核心概念：三层架构

```
┌─────────────────────────────────────────────┐
│              Schema 层（索引）                │
│   MOC（Map of Content）、标签体系、查询视图    │
├─────────────────────────────────────────────┤
│              Wiki 层（结构化）                │
│   你自己写的笔记、总结、概念解释              │
├─────────────────────────────────────────────┤
│           原始资料层（Raw）                   │
│   论文 PDF、网页快照、截图、原始代码           │
└─────────────────────────────────────────────┘
```

- **原始资料层**：保留所有一手素材，不做加工，只做归档。
- **Wiki 层**：你的理解和提炼，用 Markdown 双链连接。
- **Schema 层**：MOC 页和标签体系，提供高层导航和查询入口。

## 操作步骤

### 1. 建立目录结构

在 Obsidian Vault 中创建：

```
my-vault/
├── 00-inbox/          # Web Clipper 临时收集
├── 10-raw/            # 原始资料层
│   ├── papers/
│   ├── articles/
│   └── screenshots/
├── 20-wiki/           # Wiki 层（你的笔记）
│   ├── concepts/
│   ├── notes/
│   └── summaries/
├── 30-moc/            # Schema 层（MOC 索引）
└── assets/
```

### 2. 安装 Obsidian Web Clipper

Web Clipper 是浏览器扩展，用于把网页一键存入 `00-inbox/`：

1. 访问 [Obsidian Web Clipper 官方页面](https://obsidian.md/clipper)。
2. 安装到 Chrome / Firefox / Edge。
3. 配置存入目录为 Vault 的 `00-inbox/`。

之后浏览到有用的网页时，点击扩展图标即可保存快照。

### 3. 入库流程：从 Inbox 到 Wiki

定期（每天或每周）在 Codex 中执行入库：

```text
扫描 00-inbox/ 目录下的所有文件，
对每篇文章：
1. 提取核心观点，生成一篇结构化摘要，写入 20-wiki/summaries/
2. 提取关键概念，如果 20-wiki/concepts/ 中没有则新建概念页
3. 在摘要和概念页之间建立 Obsidian 双链 [[...]]
4. 原始文件移动到 10-raw/articles/ 对应子目录
处理完后输出入库报告。
```

### 4. 维护 Schema 层（MOC）

让 Codex 周期性生成/更新 MOC：

```text
扫描 20-wiki/ 下所有笔记，
按主题（tags 或文件夹）生成 MOC 索引页到 30-moc/，
每个 MOC 页包含：该主题下的所有笔记链接、按时间或重要度排序。
```

### 5. 查询你的知识库

```text
在我的 Wiki 中查找所有关于「Transformer 架构」的笔记，
列出概念定义页、相关论文摘要、我自己的笔记，
按时间倒序输出。
```

## 验证方法

- ✅ `00-inbox/` 处理后变为空目录，文件分别归入 `10-raw/` 和 `20-wiki/`。
- ✅ Wiki 层的摘要页包含到原始资料的链接，可追溯。
- ✅ 概念页之间的双链 `[[...]]` 在 Obsidian 图谱视图中可见。
- ✅ MOC 页中的链接全部有效，无死链。
- ✅ 查询结果覆盖了你预期应该找到的笔记。

## 风险提醒

:::warning
- **版权尊重**：原始资料层中的 PDF 和网页快照仅供个人学习，不要公开分发受版权保护的内容。
- **AI 摘要准确度**：Codex 生成的摘要可能有偏差，重要结论务必回溯原始资料核对。
- **备份**：Vault 是你的核心资产，务必配置 Git 或云备份。
- **一致性**：随着笔记增多，命名和标签可能不一致，定期让 Codex 做一次规范化清理。
:::
