---
sidebar_position: 2
title: PPT Skill：一句话生成演示文稿
description: 用 Skill 生成 PPT 初稿
---

# PPT Skill：一句话生成演示文稿

## 背景

做 PPT 是最耗时间的「最后一公里」工作——内容已经想好，但排版、配色、字号调整要反复折腾。**PPT Skill** 是社区贡献的一个 Codex Skill，它能根据你的一句话描述，自动生成一份结构清晰、可二次编辑的 PPTX 初稿。

典型场景：

- 产品评审前，需要快速把想法变成可视化幻灯片。
- 周会汇报，不想再手动画排版。
- 把一篇文档/Markdown 快速转成演示用 PPT。

## 环境

| 依赖 | 要求 |
|------|------|
| Codex CLI | ≥ 0.20（支持 `codex skill` 命令） |
| Python | ≥ 3.9（Skill 内部依赖 `python-pptx`） |
| 操作系统 | macOS / Linux / WSL |
| 网络 | 首次安装需要访问 GitHub 与 PyPI |

## 操作步骤

### 1. 安装社区 Skill

在 Codex CLI 中执行：

```bash
# 从社区仓库安装 PPT Skill
codex skill install https://github.com/community/codex-skill-ppt
```

安装完成后，确认 Skill 已注册：

```bash
codex skill list
```

输出中应能看到 `ppt` 相关条目。

### 2. 安装 Python 依赖

Skill 依赖 `python-pptx` 生成 PPTX 文件：

```bash
pip install python-pptx
```

### 3. 用一句话生成 PPT

在 Codex CLI 中直接描述你的需求，Codex 会自动调用 Skill：

```text
帮我生成一份 10 页的 PPT，主题是「Codex 使用入门」，
受众是第一次接触 AI 编程工具的开发者，
风格简洁，每页一个要点，最后一页是 Q&A。
```

Codex 会：

1. 解析你的需求并规划大纲。
2. 调用 `python-pptx` 生成 PPTX 文件。
3. 输出文件路径（通常是当前目录或 Codex 工作目录）。

### 4. 二次编辑

生成的 PPTX 文件可直接用 PowerPoint / Keynote / WPS 打开，所有文本框、标题、列表都是可编辑对象，不是图片。

## 验证方法

- ✅ 运行结束后，终端输出中包含生成的 `.pptx` 文件路径。
- ✅ 用 PowerPoint 或 Keynote 打开文件，幻灯片数量与请求一致。
- ✅ 每页的标题和正文与你的描述吻合，无乱码。
- ✅ 最后一页内容（如 Q&A）符合要求。

## 风险提醒

:::warning
- **内容准确性**：AI 生成的是初稿，涉及数据、引用、结论的部分务必人工核对。
- **排版细节**：Skill 生成的是基础排版，复杂图表、动画需要手动调整。
- **字体兼容**：如果使用了非系统字体，在他人电脑上打开可能变形，建议生成后统一改用通用字体。
- **敏感信息**：不要在 prompt 中包含商业机密或客户数据。
:::
