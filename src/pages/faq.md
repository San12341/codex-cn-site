---
title: 常见问题
description: Codex CLI 使用中的常见问题和解答
---

# 常见问题

## Codex CLI 是免费的吗？

Codex CLI 本身是开源免费的（MIT 许可证）。使用 OpenAI 的模型需要付费的 API Key，费用按 token 使用量计算。你也可以使用兼容的第三方模型（如 DeepSeek、Kimi 等）来降低成本。

## 国内能使用吗？

可以。安装时使用 npm 镜像源加速，API 访问可配置代理或使用第三方兼容服务。详见[CLI 安装指南](/docs/cli/installation)或[App 安装指南](/docs/app/installation)。

## 和 GitHub Copilot 有什么区别？

| 特性 | Codex CLI | GitHub Copilot |
|------|-----------|----------------|
| 运行环境 | 终端原生 | IDE 插件 |
| 文件访问 | 完整文件系统 | 当前文件 |
| 命令执行 | 可执行任意命令 | 不支持 |
| 开源 | ✅ MIT | ❌ |
| 模型 | 可切换任意模型 | 仅 OpenAI |

## 数据安全吗？

- **suggest 模式**：不修改任何文件
- **auto-edit 模式**：修改文件但命令需确认
- **sandbox 模式**：在隔离环境中执行
- 代码会发送到模型 API 进行推理，请勿在敏感项目中使用机密代码

## 支持哪些编程语言？

所有主流编程语言：TypeScript、JavaScript、Python、Rust、Go、Java、C++ 等。Codex 会根据项目自动识别语言和技术栈。
