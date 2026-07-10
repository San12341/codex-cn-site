---
sidebar_position: 14
title: GitHub Actions：CI 失败自动修复
description: CI 失败后自动触发 Codex 修复并开 PR
---

# GitHub Actions：CI 失败自动修复

## 背景

CI（持续集成）失败的常见场景：Lint 错误、测试失败、类型检查不过。这些问题往往只需改几行代码，但人工介入要打断当前工作流。**GitHub Actions + Codex** 可以实现：CI 失败 → 自动触发 Codex 分析日志 → 生成修复 → 自动开 PR → 再次触发 CI 验证。

适用场景：

- Lint / 格式化错误自动修复
- 测试失败后自动定位并修复代码
- 依赖升级导致的 breaking change 快速适配
- 减少团队在 CI 维护上的人力消耗

## 环境

| 依赖 | 要求 |
|------|------|
| GitHub 仓库 | 启用 GitHub Actions |
| Codex CLI | 服务器端运行（GitHub Actions Runner） |
| OpenAI API Key | 用于 Codex 认证 |
| 仓库权限 | 允许 Actions 创建 PR |

## 完整 Workflow 配置

在仓库中创建 `.github/workflows/codex-autofix.yml`：

```yaml
name: Codex Auto-Fix

on:
  workflow_run:
    workflows: ["CI"]          # 监听主 CI workflow
    types:
      - completed

jobs:
  autofix:
    # 只在 CI 失败时触发
    if: ${{ github.event.workflow_run.conclusion == 'failure' }}
    runs-on: ubuntu-latest
    permissions:
      contents: write            # 推送修复分支
      pull-requests: write       # 创建 PR

    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install Codex
        run: npm install -g @openai/codex

      - name: Fetch failing CI logs
        id: logs
        run: |
          # 通过 GitHub API 获取失败 job 的日志
          LOG_URL=$(gh api \
            repos/${{ github.repository }}/actions/runs/${{ github.event.workflow_run.id }}/logs \
            2>/dev/null || echo "")
          echo "log_url=$LOG_URL" >> $GITHUB_OUTPUT
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}

      - name: Run Codex to fix
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
        run: |
          # 描述问题让 Codex 分析并修复
          codex --yes "CI 刚刚失败了，请分析失败的日志，
          定位问题并修复代码。修复后请确保本地能通过对应的检查。
          不要做无关的改动。"

      - name: Create fix branch and PR
        run: |
          BRANCH="bot/codex-autofix-${{ github.event.workflow_run.head_branch }}-$(date +%s)"
          git config user.name "codex-bot"
          git config user.email "bot@example.com"
          git checkout -b "$BRANCH"
          git add -A
          git commit -m "fix: Codex 自动修复 CI 失败"
          git push origin "$BRANCH"

          gh pr create \
            --head "$BRANCH" \
            --base "${{ github.event.workflow_run.head_branch }}" \
            --title "fix: Codex 自动修复 CI 失败" \
            --body "CI run ${{ github.event.workflow_run.html_url }} 失败，Codex 自动分析并生成本修复 PR。请人工 review 后合并。" \
            --label "codex-autofix"
        env:
          GH_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

## 工作原理解析

```
  代码推送                自动触发                  CI 成功？
    │                       │                        │
    ▼                       ▼                        ▼
 GitHub ──────► CI Workflow ──────────►  失败 ──► 触发 Codex Auto-Fix
                                                │
                                    ┌───────────┘
                                    ▼
                           1. 拉取 CI 失败日志
                           2. Codex 分析根因
                           3. 在 Runner 中修改代码
                           4. 本地验证修复
                           5. 创建修复分支 + PR
                                    │
                                    ▼
                          人工 Review → 合并 → CI 重跑 → 通过 ✓
```

关键点：
- **`workflow_run` 触发**：监听主 CI workflow 完成事件，只在失败时执行。
- **`permissions`**：需要 `contents: write` 和 `pull-requests: write` 才能推送分支和创建 PR。
- **`--yes` 参数**：让 Codex 在非交互模式下自动执行修复。
- **隔离的分支**：修复总是在独立分支上，不直接推到主分支。

## 踩坑记录

### 1. PR 权限不足

**现象**：Codex 修复成功，但 `gh pr create` 报 `Resource not accessible by integration`。

**原因**：GitHub Actions 默认的 `GITHUB_TOKEN` 权限受限。

**解决**：
- 仓库 Settings → Actions → General → Workflow permissions → 选择 **Read and write permissions**。
- 或在 workflow 中显式声明 `permissions: pull-requests: write`。

### 2. 计费问题

**现象**：频繁触发的 CI 失败导致 OpenAI API 费用飙升。

**原因**：每次 CI 失败都触发 Codex 分析，失败频繁时成本累积。

**解决**：
- 在 workflow 中增加触发限制：只对特定分支（如 `main`）触发。
- 增加冷却时间：同一分支失败后 30 分钟内不重复触发。

```yaml
jobs:
  autofix:
    if: ${{ github.event.workflow_run.conclusion == 'failure' && github.event.workflow_run.head_branch == 'main' }}
```

### 3. Codex 改了无关代码

**现象**：Codex 除了修复 CI，还顺手重构了周边代码。

**解决**：在 prompt 中强调「只修复 CI 失败，不做任何无关改动」，并在 PR 模板中提醒 reviewer 重点检查 diff。

### 4. 日志获取失败

**现象**：`gh api .../logs` 返回 410 或空。

**原因**：GitHub Actions 日志有保留期（默认 90 天），且 API 可能需要额外权限。

**解决**：改用上传日志 artifact 方案——在主 CI workflow 中失败时上传日志 artifact，Codex workflow 下载 artifact 分析。

## 验证方法

- ✅ 故意提交一个会触发 CI 失败的改动（如引入 lint 错误）。
- ✅ CI 失败后，观察 Actions 中出现 `Codex Auto-Fix` workflow 运行。
- ✅ Codex 成功创建修复分支和 PR。
- ✅ PR 的 diff 只包含必要的修复，无无关改动。
- ✅ PR 合并后 CI 重新运行并通过。

## 风险提醒

:::warning
- **成本控制**：每次触发都消耗 OpenAI API 额度，务必加触发限制和冷却。
- **自动合并风险**：建议 PR 必须经过人工 review，不要设置自动合并。
- **Secret 管理**：`OPENAI_API_KEY` 用 GitHub Secrets 管理，不要硬编码。
- **Bot 权限**：codex-bot 的 commit 不应触发额外的 CI workflow（避免循环），在 workflow 中用 `if: github.actor != 'codex-bot'` 过滤。
- **代码安全**：Codex 在 Runner 中有完整代码访问权限，确保没有敏感文件被泄露到 PR。
:::
