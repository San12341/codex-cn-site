---
sidebar_position: 1
title: 案例库总览
description: 15 个可复现的 Codex 实战案例索引
---

# 案例库总览

本案例库收录 **15 个可复现的 Codex 实战案例**，全部来自真实使用场景的整理。每个案例都包含完整的：**背景介绍 → 环境准备 → 操作步骤 → 验证方法 → 风险提醒**，照着做就能复现。

## 按类型分类

| 类型 | 覆盖案例 | 你能学到什么 |
|------|----------|--------------|
| **内容生产** | PPT Skill、Draw.io MCP、HyperFrames | 用 AI 快速生成演示文稿、架构图、动画视频 |
| **知识库** | Obsidian 配图、飞书 CLI、LLM Wiki、Notion MCP | 让 AI 进出你的知识管理工具，自动整理与创作 |
| **医学科研** | 临床文献综述 | 用 PICO 框架整理文献、生成可复核证据表 |
| **浏览器自动化** | Playwright MCP、Chrome 直接控制 | 让 AI 操控浏览器完成搜索、抓取、表单等任务 |
| **团队协作** | 飞书 CLI、Lark Coding Agent Bridge | 把 Codex 接入团队协作工具，在群聊中直接使用 |
| **发布运维** | DKFile 网页发布、云服务器远程修复、GitHub Actions 自动修复 | 把 AI 产物送到线上、远程排障、CI 自愈 |

## 15 个案例清单

| 编号 | 案例名 | 核心场景 | 推荐入口 | 验证重点 |
|------|--------|----------|----------|----------|
| 01 | [PPT Skill](./ppt-skill) | 一句话生成演示文稿初稿 | Codex CLI | PPTX 文件能正常打开 |
| 02 | [Draw.io MCP](./drawio-mcp) | AI 自动绘制架构图/流程图 | Codex CLI / App | 导出的 PNG/XML 可二次编辑 |
| 03 | [Playwright MCP](./playwright-mcp) | 驱动浏览器完成自动化任务 | Codex CLI | 浏览器按指令打开并操作页面 |
| 04 | [HyperFrames](./hyperframes) | 用 HTML/CSS/JS 生成动画视频 | Codex App | 输出的 MP4/GIF 可播放 |
| 05 | [Obsidian 配图](./obsidian) | 知识库中自动生成文章配图 | Codex CLI | 图片正确写入 Vault 并可预览 |
| 06 | [飞书 CLI](./feishu-cli) | 一句话操作飞书文档和多维表格 | Codex CLI | 飞书工作空间中出现新增内容 |
| 07 | [LLM Wiki](./llm-wiki) | 在 Obsidian 搭建 AI 知识库 | Codex CLI | 三层结构可查询、可追溯 |
| 08 | [Figma MCP](./figma-mcp) | 读取设计稿并辅助实现前端页面 | Codex CLI / App | 生成的页面与设计稿一致 |
| 09 | [Notion MCP](./notion-mcp) | 直接读写 Notion 工作空间 | Codex CLI / App | Notion 中出现新增/更新页面 |
| 10 | [DKFile 发布](./dkfile) | 网页一键发布到公网 | Codex CLI | 公网链接可访问 |
| 11 | [云服务器远程修复](./remote-bugfix) | 远程定位并修复 Bug | Codex CLI（远程模式） | Bug 修复且服务恢复正常 |
| 12 | [Chrome 直接控制](./chrome-browser) | 通过浏览器插件执行网页任务 | Codex App | 浏览器按指令完成搜索/操作 |
| 13 | [GitHub Actions 自动修复](./github-actions) | CI 失败后自动触发 Codex 修复并开 PR | GitHub Actions | PR 被自动创建且 CI 通过 |
| 14 | [临床文献综述](./clinical-review) | 整理成可复核证据表 | Codex CLI | 证据表字段齐全、可追溯 |
| 15 | [Lark Bridge](./lark-bridge) | 把 Codex CLI 桥接到飞书群聊 | Codex CLI + 飞书 | 飞书中收发消息正常 |

## 怎么选择先看哪个

### 按你的角色

- **产品/运营同学**：从 [PPT Skill](./ppt-skill) 和 [DKFile 发布](./dkfile) 入手，最快看到产出。
- **开发同学**：先看 [Playwright MCP](./playwright-mcp) 和 [云服务器远程修复](./remote-bugfix)，直接进入工程实战。
- **知识工作者/研究者**：从 [LLM Wiki](./llm-wiki) 或 [临床文献综述](./clinical-review) 开始，建立自己的工作流。
- **设计师**：[Figma MCP](./figma-mcp) 是你的首选。

### 按你想解决的问题

- **想快速产出可视化内容** → PPT Skill、Draw.io MCP、HyperFrames
- **想让 AI 进出我的工具链** → 飞书 CLI、Notion MCP、Obsidian 配图
- **想让 AI 自动化浏览器** → Playwright MCP、Chrome 直接控制
- **想把 AI 接入发布/运维流程** → DKFile 发布、云服务器远程修复、GitHub Actions

### 按难度递进

1. **入门（无需配置）**：PPT Skill、DKFile 发布
2. **进阶（需要安装 MCP/插件）**：Draw.io MCP、Playwright MCP、Figma MCP、Notion MCP、Chrome 控制
3. **高阶（需要远程/CI 环境）**：云服务器远程修复、GitHub Actions 自动修复

:::tip 建议
第一次接触 Codex 的读者，建议先从「入门」级别挑一个案例跑通，建立对 Codex 工作流的直观感受，再逐步尝试更复杂的场景。
:::
