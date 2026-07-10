---
sidebar_position: 4
title: Playwright MCP：让 AI 操控浏览器
description: 用 Playwright 驱动浏览器完成自动化任务
---

# Playwright MCP：让 AI 操控浏览器

## 背景

[Playwright](https://playwright.dev) 是微软开源的浏览器自动化框架，支持 Chromium、Firefox、WebKit。**Playwright MCP** 把这套能力封装成 MCP 工具，让 Codex 能直接控制浏览器——打开页面、点击、输入、截图、抓取数据。

适用场景：

- 自动化搜索并收集结果
- 抓取需要登录/动态加载的页面内容
- 表单自动填写与提交
- 网页 UI 回归测试
- 生成操作录屏/截图用于文档

## 环境

| 依赖 | 要求 |
|------|------|
| Codex CLI | 支持 MCP 的版本 |
| Node.js | ≥ 18 |
| 浏览器 | Playwright 会自动下载所需浏览器内核 |

## 操作步骤

### 1. 安装 Playwright MCP

一条命令完成安装：

```bash
codex mcp add playwright npx @playwright/mcp@latest
```

验证：

```bash
codex mcp list
# 应看到 playwright 条目
```

### 2. 首次运行安装浏览器内核

Playwright 需要浏览器内核，首次使用时安装：

```bash
npx playwright install chromium
```

（按需可加 `firefox webkit`）

### 3. 任务示例：搜索并收集结果

在 Codex CLI 中描述任务：

```text
用 Playwright 帮我做以下任务：
1. 打开 https://www.google.com
2. 搜索 "Codex CLI OpenAI"
3. 抓取第一页搜索结果的标题和链接
4. 把结果整理成一个 markdown 表格输出
```

Codex 会调用 Playwright MCP 的工具（如 `browser.navigate`、`browser.click`、`browser.snapshot`）逐步执行，并在终端输出结果。

### 4. 任务示例：抓取动态页面

```text
用 Playwright 打开 https://news.ycombinator.com，
等页面加载完成后，抓取前 10 条新闻的标题、分数、评论数，
保存到 hackernews-top10.json。
```

### 5. 截图与录屏

```text
用 Playwright 打开我的本地预览 http://localhost:3000，
分别在桌面和手机视口截图，
保存到 ./screenshots/ 目录。
```

## 验证方法

- ✅ 终端输出中能看到 Codex 调用了 `browser.navigate`、`browser.click` 等工具。
- ✅ 搜索任务输出包含真实的搜索结果标题和链接。
- ✅ 生成的 JSON / 截图文件真实存在于指定路径。
- ✅ 用 `ls -la` 确认文件大小非零。

## 风险提醒

:::warning
- **网站 ToS**：自动化抓取可能违反目标网站的服务条款，生产环境请遵守 `robots.txt` 和频率限制。
- **登录态**：Playwright 默认是新会话，不会继承你浏览器的登录状态。需要登录的任务要单独处理认证。
- **验证码**：遇到 CAPTCHA 时自动化会卡住，需要人工介入或使用合法的验证码服务。
- **资源占用**：浏览器自动化比较吃内存，长时间运行建议加超时和重试逻辑。
- **敏感操作**：不要让 AI 自动提交涉及支付的表单，除非你完全理解风险。
:::
