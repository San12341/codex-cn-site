---
sidebar_position: 6
title: Obsidian：知识库自动配图
description: 在 Obsidian 中用 Codex 自动生成文章配图
---

# Obsidian：知识库自动配图

## 背景

[Obsidian](https://obsidian.md) 是流行的本地知识库工具。写笔记时，配图往往是最费时的一环——找图、截图、上传、插入，每一步都打断写作流。通过 **Obsidian Terminal 插件 + Codex CLI**，你可以在 Obsidian 内部直接调用 Codex，让它根据文章内容自动生成配图并写入 Vault。

适用场景：

- 技术博客写作，需要架构图/示意图
- 知识卡片配图
- 批量为历史笔记补充配图
- 生成图示后自动上传到图床

## 环境

| 依赖 | 要求 |
|------|------|
| Obsidian | 最新稳定版 |
| Obsidian Terminal 插件 | 社区插件市场安装 |
| Codex CLI | 已登录可用 |
| 图床（可选） | 如 PicGo、Cloudinary、自建 OSS |

## 操作步骤

### 1. 安装 Obsidian Terminal 插件

1. 打开 Obsidian → 设置 → 社区插件。
2. 关闭「安全模式」。
3. 浏览 → 搜索 **Terminal**。
4. 安装并启用。

启用后，可以用快捷键（默认 `Ctrl/Cmd + ~`）在 Obsidian 内打开终端面板。

### 2. 在 Obsidian 终端中登录 Codex

```bash
codex login
```

按提示完成认证。验证登录成功：

```bash
codex auth status
```

### 3. 在 Vault 中写入文档和生成配图

在终端中，让 Codex 读取当前笔记并生成配图：

```text
读取当前打开的笔记 2026-07-notes.md，
根据文章的「系统架构」这一节，
生成一张技术示意图（SVG 格式），
保存到当前 Vault 的 assets/ 目录下，
并在笔记中对应位置插入 ![[assets/architecture.svg]]。
```

Codex 会：

1. 读取笔记内容。
2. 根据语义生成 SVG 图片文件。
3. 把文件写入 Vault 的 assets 目录。
4. 在 Markdown 中插入引用。

回到 Obsidian 编辑区，图片会自动渲染显示。

### 4. 图床上传（可选）

如果你需要把图片同步到公网图床（用于博客发布等），可以让 Codex 调用图床 CLI：

```text
把 assets/architecture.svg 上传到我的 PicGo 图床，
返回的 URL 替换笔记中的本地引用。
```

Codex 会调用 `picgo upload` 命令并替换 Markdown 中的路径。

## 验证方法

- ✅ `assets/` 目录下出现新生成的图片文件。
- ✅ Obsidian 中打开笔记，图片正常渲染（不是裂图）。
- ✅ Markdown 源码中引用路径正确：`![[assets/xxx.svg]]`。
- ✅ 如做了图床上传，源码中的路径已替换为公网 URL，且 URL 可访问。

## 风险提醒

:::warning
- **Vault 路径**：操作前确认 Codex 的工作目录是 Vault 根目录，避免文件写到错误位置。
- **文件覆盖**：生成图片时注意命名冲突，建议用日期或 UUID 命名。
- **图床密钥**：图床 API Key 属于敏感信息，建议放在环境变量而非 Vault 中。
- **图片版权**：AI 生成的图片注意是否符合你的使用场景许可。
- **Git 同步**：如果你的 Vault 用 Git 同步，生成大量图片会增加仓库体积，建议用 Git LFS 或单独的 assets 仓库。
:::
