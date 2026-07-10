---
sidebar_position: 11
title: DKFile：网页一键发布到公网
description: 最无门槛的 AI 网页发布方案
---

# DKFile：网页一键发布到公网

## 背景

用 Codex 生成一个 HTML 页面后，怎么快速让别人看到？传统方案要部署服务器、配置域名，门槛不低。**DKFile** 提供了最简单的方案：上传文件即得公网链接，几秒钟就能分享。

适用场景：

- 把 Codex 生成的 Landing Page 发给同事评审
- 快速发布一个临时活动页
- 分享原型 Demo 给客户
- 发布不需要后端的纯静态页面

## 环境

| 依赖 | 要求 |
|------|------|
| Codex CLI | 用于生成页面和调用 API |
| DKFile 账号 | 注册 [dkfile.com](https://dkfile.com)（或类似静态托管服务） |
| API Key（可选） | 如需全自动化，在 DKFile 后台获取 |

## 操作方式一：手动上传

### 1. 用 Codex 生成页面

```text
帮我生成一个产品介绍页：
- 主题：一款名为 NovaTask 的任务管理 App
- 包含 Hero、功能特性、用户评价、CTA 四个区块
- 配色用 indigo + slate
- 响应式，输出单个 index.html 文件（内联 CSS）
```

### 2. 上传到 DKFile

1. 打开 DKFile 网页端。
2. 拖拽 `index.html` 到上传区。
3. 获得公网链接，如 `https://dkfile.com/p/abc123`。

### 3. 分享

把链接发给任何人，浏览器直接打开即可。

## 操作方式二：Codex + API 全自动化

### 1. 获取 API Key

在 DKFile 后台 → API 设置中生成 API Key，配置为环境变量：

```bash
export DKFILE_API_KEY=dk_xxxxxxxxxxxx
```

### 2. 一句话发布

在 Codex 中：

```text
生成一个产品介绍页（NovaTask 任务管理 App），
配色 indigo + slate，响应式，
生成后用 DKFile API 上传，
返回公网链接给我。
```

Codex 会：

1. 生成 `index.html`。
2. 调用 DKFile API 上传（`curl -F file=@index.html https://api.dkfile.com/upload -H "Authorization: Bearer $DKFILE_API_KEY"`）。
3. 输出公网链接。

### 3. 更新已发布页面

```text
把已经发布的 NovaTask 页面更新一下：
- Hero 区的副标题改成 "极简任务管理，专注重要的事"
- 功能特性区增加一个「AI 智能提醒」
更新完成后重新上传到 DKFile。
```

## 与 Vercel / GitHub Pages 对比

| 特性 | DKFile | Vercel | GitHub Pages |
|------|--------|--------|--------------|
| 上传方式 | 拖拽/API | Git 推送 | Git 推送 |
| 需要 Git | 否 | 是 | 是 |
| 自定义域名 | 部分支持 | 支持 | 支持 |
| HTTPS | 自动 | 自动 | 自动 |
| 适合场景 | 快速分享、临时页面 | 正式项目、全栈应用 | 文档、开源项目 |
| 上手难度 | 最低 | 中等 | 中等 |
| 免费额度 | 有 | 有 | 有 |

**选择建议**：
- **临时分享 / Demo** → DKFile
- **正式上线产品** → Vercel
- **开源项目文档** → GitHub Pages

## 验证方法

- ✅ 上传成功后，DKFile 返回的公网链接可正常访问。
- ✅ 页面在不同设备（桌面/手机）上显示正常。
- ✅ CSS、图片等资源加载无 404。
- ✅ 全自动化流程中，Codex 输出包含上传成功的响应和链接。

## 风险提醒

:::warning
- **链接稳定性**：免费静态托管服务的链接可能有时效或流量限制，正式业务请用自有域名 + 正式托管。
- **敏感信息**：上传前确认 HTML 中不包含 API Key、密钥等敏感信息。
- **内容合规**：发布到公网的内容需符合当地法律法规。
- **备份**：DKFile 上的文件不等于永久存档，重要页面建议同时保存到自己的 Git 仓库。
:::
