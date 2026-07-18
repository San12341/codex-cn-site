---
sidebar_position: 16
title: "Lark Coding Agent Bridge：把 Codex CLI 搬进飞书群聊"
description: 将本地 Codex CLI 桥接到飞书，实现在手机、群聊和文档中与 Codex 协作
---

# Lark Coding Agent Bridge：把 Codex CLI 搬进飞书群聊

## 为什么要把 Codex 接入飞书

很多人把 Codex CLI 装在本机后，用两天就放下了，原因不是能力不够，而是**协作入口太分散**：

- 需求在飞书群里，执行在 terminal 里，反馈要靠截图和复制粘贴来回搬运；
- 一个项目开三四个 terminal tab，关掉就找不回上下文；
- 出门没带电脑，想追问一句"刚才那个 bug 修完没"根本没法开口；
- Codex 写出来的 markdown spec，团队还要再装个预览器才能读。

**Lark Coding Agent Bridge**（以下简称 Bridge）就是来解决这件事的：它把本地 Codex CLI 桥接到飞书，让 Codex 变成飞书里的一个 bot，你可以**在手机上、在群聊里、在话题里、在文档评论区**和它对话。

**项目地址**：[github.com/zarazhangrui/lark-coding-agent-bridge](https://github.com/zarazhangrui/lark-coding-agent-bridge)

---

## 一、5 分钟安装与首跑

### 前置条件

| 依赖 | 要求 |
|-|-|
| Node.js | `>= 20.12.0`（`node -v` 自查） |
| Codex CLI | 已 `codex login` 登录 |
| 飞书账号 | 有创建 PersonalAgent 应用的权限 |

如果还没装 Codex CLI，先按 [官方文档](https://developers.openai.com/codex/cli) 装好并登录。

### 一行命令启动

```bash
# 方式 A：临时跑（npx，不污染全局）
npx -y lark-channel-bridge@latest run

# 方式 B：全局安装（推荐，后续要用后台服务）
npm i -g lark-channel-bridge
lark-channel-bridge run
```

首次运行会弹出**二维码向导**：

1. 终端里渲染出一个 QR 码
2. 用飞书 App 扫码
3. 选择或新建一个 **PersonalAgent 应用**
4. 按提示选择初始化 Codex
5. 配置写入 `~/.lark-channel/config.json`

配好后，**直接在飞书里给这个 bot 发一条消息**，能收到 Codex 的回复，说明桥接通了。

:::tip
你不需要在启动时指定项目目录。Bridge 会给你建一个默认工作目录；启动后在飞书里发 `/cd <你的项目路径>` 就能切到真实项目。
:::

### 切到后台服务（长期运行）

前台 `run` 用于首跑和调试。验证 bot 能正常收发消息后，`Ctrl-C` 停掉，改用系统服务：

```bash
lark-channel-bridge start     # 注册后台服务
lark-channel-bridge status    # 查看状态
lark-channel-bridge stop      # 停止
```

| 系统 | 服务类型 |
|-|-|
| macOS | launchd user agent |
| Linux | systemd user unit |
| Windows | Task Scheduler 任务 |

日志在 `~/.lark-channel/profiles/<profile>/logs/daemon/`。

:::warning
务必 `npm i -g` 全局安装后再 `start`。如果用 `npx` 启动后台服务，npm 清缓存时会把 daemon 一起清掉。
:::

---

## 二、接入飞书后能做什么

### 手机端对话

合上电脑也能继续追问。Codex 接入飞书后，你的"编程助手"第一次脱离了工位：

- 通勤时用语音输入追问"刚才那个 PR 改了哪些文件"
- 散步时让 Codex 先把思路写下来，回家直接接着干
- Mac 用户建议装 [Amphetamine](https://apps.apple.com/us/app/amphetamine/id937984704) 让合盖不休眠

### 多 session 管理：用飞书群替代 terminal tab

以前：开 5 个项目 = 5 个 terminal tab，切来切去找不到。
现在：**一个群 = 一个项目，一个话题 = 一个 session**。

```
/new chat 重构支付模块
```

Bridge 会**自动拉一个新群**，把你和 bot 都拉进去，继承当前工作目录并开新会话。历史上下文全部沉淀在飞书里，关 terminal 也不丢。

### 富文本回复

Codex 原本只能输出大段纯文本。接入飞书后可以：

- 输出**飞书表格**（比如 API 列表对比）
- 发**长图**，直接在飞书里查看
- **图文混排**消息，比 terminal 里看 spec 舒服十倍

### 交互卡片：按钮替代打字

Codex 让你做选择题时，可以直接发一张**飞书卡片**，点按钮就行：

- 选择方案 → 卡片按钮
- 确认运行 → 卡片按钮
- 终止任务 → 卡片底部的停止按钮

### 文档协作

Codex 写 spec 不再是扔给你一个 `.md` 文件，而是**直接生成飞书文档**。团队可以划词评论、多人协同审阅。

### 消息转任务

群里的需求、用户反馈，直接**合并转发**给 Codex bot，它就能开始干活。

---

## 三、斜杠命令速查

在飞书里发斜杠命令即可控制 Bridge，不需要回 terminal。

### 偏好设置

| 命令 | 作用 |
|-|-|
| `/config` | 调整回复方式（卡片/纯文本）、工具调用显示、群内 @ 要求、并发上限 |
| `/timeout 15` | 当前 session 15 分钟无响应自动 kill |
| `/timeout off` | 关闭探活 |
| `/account` | 查看当前绑定的 app；`/account change` 热切换 |

### 会话管理

| 命令 | 作用 |
|-|-|
| `/new` 或 `/reset` | 清空当前会话 |
| `/new chat [名字]` | 新建群 + 新 session |
| `/resume [N]` | 列出最近 N 个历史会话，点按钮恢复 |
| `/status` | 当前工作目录 / session / agent 状态 |

### 工作目录与工作空间

| 命令 | 作用 |
|-|-|
| `/cd <路径>` | 切换 Codex 工作目录（会重置 session） |
| `/ws save <名字>` | 把当前工作目录存为命名工作空间 |
| `/ws use <名字>` | 切到命名工作空间 |
| `/ws list` | 列出所有命名工作空间 |
| `/ws remove <名字>` | 删除命名工作空间 |

:::tip
你有 3 个常用项目，分别 `/ws save payments`、`/ws save mobile`、`/ws save docs`，之后切换只要 `/ws use payments`。
:::

### 运行控制与诊断

| 命令 | 作用 |
|-|-|
| `/stop` | 终止当前 Codex 任务 |
| `/reconnect` | 强制重连 WebSocket（网络抖动后用） |
| `/ps` | 列出本机所有 Bridge 进程 |
| `/doctor [描述]` | 把最近日志 + 故障描述交给 Codex 自助诊断 |

---

## 四、多 Profile：按项目或团队隔离

每个 profile 维护独立的应用凭据、会话、工作目录和日志。需要按项目、按团队、按权限边界隔离时，就建多个 profile：

```bash
# 为不同项目分别创建 profile
lark-channel-bridge start --profile payments --agent codex
lark-channel-bridge start --profile mobile    --agent codex

# 只重启 payments 的 bot
lark-channel-bridge restart --profile payments
lark-channel-bridge status  --profile payments
```

| 场景 | 推荐配置 |
|-|-|
| 单人单项目 | 默认 profile 即可 |
| 多项目并行 | 每个项目建独立 profile，工作目录、会话、日志全隔离 |
| 多团队共用一台机器 | 每个团队一个 profile，绑定不同 app |
| 只想重启某个项目 | `restart --profile <名字>`，不影响其他 |

---

## 五、权限控制

**开箱即用，只有你自己能用这个 bot**。Bridge 会自动从飞书侧识别 app 创建者，其他人 DM 或在群里 @ 都会被静默忽略。

要开放给团队，用三类名单：

| 名单 | 控制范围 | 添加 | 移除 |
|-|-|-|-|
| Allowed users | 谁能 DM bot | `/invite user @them` | `/remove user @them` |
| Allowed chats | 哪些群全员可用 | `/invite group` | `/remove group` |
| Admins | 谁能改配置 + 绕过限制 | `/invite admin @them` | `/remove admin @them` |

常见部署套路：

- **就我一个人用** → 什么都不用配
- **让同事能 DM** → `/invite user @他`
- **开放某个工作群** → 在那个群里发 `/invite group`
- **首次上线全部开放** → `/invite all group`，再逐个收口
- **加个管理员** → `/invite admin @他`

:::tip
修改即时生效，下一次消息就按新名单走，无需重启。
:::

---

## 六、权限模式

Bridge 给 Codex 的权限有三档：

| Bridge access | Codex 模式 | 含义 |
|-|-|-|
| `full` | `danger-full-access` | 完整权限，可执行任意命令、写任意文件（**默认**） |
| `workspace` | `workspace-write` | 只能在当前工作目录内写 |
| `read-only` | `read-only` | 只读 |

在 profile 的 `permissions` 字段配置：

```json
{
  "permissions": {
    "defaultAccess": "full",
    "maxAccess": "full"
  }
}
```

- `defaultAccess`：用户没显式指定时的默认值
- `maxAccess`：该 profile 能给 agent 的**最高权限上限**，防止误操作提权

:::warning
`workspace` 和 `read-only` 模式会限制本地工具执行、登录授权流、文件写入等能力。如果 Codex 突然不能写文件或跑测试了，先检查是不是被降级了。
:::

---

## 七、计费说明

Codex CLI 走的是 OpenAI 自己的计费体系，和 Bridge 无关。

**路径一：ChatGPT 订阅（Plus / Pro / Business）**

- Codex CLI 作为客户端使用，消耗对应档位的 **Codex 额度**
- Pro 套餐每月有固定额度上限，跑完后降级或暂停
- Bridge 不改变调用路径——你在飞书里发的消息，走的是和 terminal 里完全一样的通道

**路径二：API Key（按 token 付费）**

- 每次 Codex 调用按 `prompt_tokens + completion_tokens` 计费
- Bridge 不做任何缓存或去重，**每次飞书消息都会触发一次 Codex 调用**
- 建议给测试用的 profile 配一个**月度预算上限**

| 使用强度 | 推荐路径 |
|-|-|
| 偶尔写代码、做 demo | ChatGPT Plus 订阅 |
| 日常重度使用、多 profile 并行 | ChatGPT Pro 或 API Key |
| 团队共用 bot | API Key + 项目预算上限 |

:::warning
Bridge 默认不做消息节流，飞书里一段长对话 = Codex 额度一直烧。高频轮询场景建议关掉 COT detailed 模式并设 `/timeout 10` 防止卡死空转。
:::

---

## 八、常见问题排查

**bot 沉默，完全不回复**

三个常见原因：
1. Codex CLI 没登录 → 终端跑 `codex login` 检查
2. 工作目录已被删 → `/status` 查看，`/cd` 切换
3. WebSocket 掉线 → `/reconnect`

**卡片卡在最后一帧**

开启 idle watchdog：`/config` 全局开，或 `/timeout 10` 给当前 session 设 10 分钟超时。

**群聊里 @bot 没反应**

1. 群没被加入 allowed chats → `/invite group`
2. 群里要求 @ 但没 @ 到 bot → 检查 `/config` 里的 "require @ in groups"

**换机器怎么搬配置**

```bash
lark-channel-bridge profile export codex --include-secrets --yes --output ./codex.json
```

:::warning
导出带 `--include-secrets` 的文件包含敏感信息，别上传到公开仓库。
:::

---

## 九、部署清单（可直接抄）

假设你是团队管理员，要给 3 个工程师开放 Codex bot：

```bash
# 1. 全局安装
npm i -g lark-channel-bridge

# 2. 首跑绑定 PersonalAgent app
lark-channel-bridge run
# 扫码 → 选/建 app → 选 codex → Ctrl-C 停掉

# 3. 启动后台服务
lark-channel-bridge start --profile codex --agent codex

# 4. 切到常用项目（在飞书里发）
#    /cd /home/ubuntu/my-project
#    /ws save main

# 5. 开放给同事（在飞书里发）
#    /invite user @alice
#    /invite user @bob
#    /invite admin @tech-lead

# 6. 开放某个工作群（在那个群里发）
#    /invite group

# 7. 设置 idle watchdog（可选）
#    /timeout 15
```

部署完，所有人都能在飞书里直接和 Codex 对话了。

---

## 参考来源

- **项目仓库**：[zarazhangrui/lark-coding-agent-bridge](https://github.com/zarazhangrui/lark-coding-agent-bridge)
- **Codex CLI 官方文档**：[developers.openai.com/codex/cli](https://developers.openai.com/codex/cli)
- **飞书 CLI**：`npx @larksuite/cli@latest install`（参见 [飞书 CLI 案例](./feishu-cli)）
