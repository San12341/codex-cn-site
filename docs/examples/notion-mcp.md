---
sidebar_position: 10
title: Notion MCP：打通知识空间
description: 让 Codex 直接读写你的 Notion 工作空间
---

# Notion MCP：打通知识空间

## 背景

[Notion](https://www.notion.so) 是广泛使用的知识管理和协作工具。**Notion MCP** 让 Codex 能直接读写你的 Notion 工作空间——查询页面、创建笔记、更新数据库记录、整理知识结构。

适用场景：

- 把 Codex 的分析结果直接写入 Notion
- 用自然语言查询 Notion 数据库
- 批量整理/重组 Notion 页面结构
- 把外部资料自动归档到 Notion

## 环境

| 依赖 | 要求 |
|------|------|
| Codex CLI / App | 支持 MCP 的版本 |
| Notion 账号 | 有管理员或编辑权限的工作空间 |
| Node.js | ≥ 18 |

## 操作步骤

### 1. 安装 Notion MCP

```bash
codex mcp add notion -- npx -y @notion/mcp-server@latest
```

### 2. 创建 Notion Integration 并授权

1. 访问 [Notion Integrations](https://www.notion.so/my-integrations) → **Create new integration**。
2. 记下 **Internal Integration Secret**（以 `ntn_` 开头）。
3. 配置到 MCP：

```bash
export NOTION_API_KEY=ntn_xxxxxxxxxxxx
```

4. **关键一步**：在 Notion 中，打开你想让 Codex 访问的页面/数据库 → 菜单 → **Connections** → 添加你创建的 Integration。

:::caution
Integration 默认无法访问任何页面，必须在每个目标页面上手动授权。忘记这一步会导致「资源未找到」错误。
:::

验证 MCP 连接：

```bash
codex mcp list
# notion 状态为 healthy
```

### 3. 读取工作空间

```text
用 Notion MCP 列出我的工作空间中所有顶级页面和数据库，
输出一个层级树。
```

```text
读取我的 "Reading List" 数据库，
筛选出标签包含 "AI" 且状态为 "未读" 的条目，
按添加日期排序输出 Markdown 表格。
```

### 4. 写入内容

```text
在 Notion 的 "Tech Notes" 页面下创建一篇新笔记：
- 标题：Codex MCP 使用心得
- 内容：包含三个小节（安装、使用技巧、踩坑记录）
- 给页面打上标签：tool, ai
```

```text
在 "Task Tracker" 数据库中新增一条记录：
- 任务名：整理本周会议纪要
- 负责人：me
- 截止日期：2026-07-15
- 优先级：High
```

### 5. 批量重组

```text
扫描 "Inbox" 数据库中所有超过 7 天未处理的条目，
按标签自动归类到对应的归档数据库（Tech / Life / Reading），
并在原条目添加备注 "已自动归档于 YYYY-MM-DD"。
```

## 验证方法

- ✅ Notion 界面中出现新创建的页面，标题和内容正确。
- ✅ 数据库查询结果与 Notion 界面手动筛选一致。
- ✅ 批量操作后，条目数量变化符合预期。
- ✅ Codex 终端输出包含 API 调用成功的响应。

## 风险提醒

:::warning
- **授权范围**：Integration 只能访问显式授权的页面，定期检查授权列表，移除不再需要的页面。
- **API Key 保管**：`ntn_` 开头的密钥是敏感凭证，用环境变量管理，不要提交到仓库。
- **批量写入**：大批量操作前先在小范围测试，避免误操作导致数据混乱。
- **不可逆操作**：删除操作不可撤销，建议 Codex 做删除前先创建备份副本。
- **速率限制**：Notion API 有请求频率限制，大批量操作注意加延迟。
:::
