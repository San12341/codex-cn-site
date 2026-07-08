---
sidebar_position: 4
title: VS Code 编辑器
description: 安装 VS Code 并配置 Codex IDE 扩展——推荐的开发环境
---

# VS Code 编辑器

VS Code 是最流行的代码编辑器，Codex 提供原生 IDE 扩展支持。

## 为什么需要 VS Code

- **Codex IDE 扩展** — 在编辑器内直接使用 Codex，无需切换终端
- **代码编辑** — 语法高亮、智能补全、Git 集成
- **终端集成** — 内置终端，可直接运行 Codex CLI
- **生态丰富** — 海量扩展支持各种语言和工具

## macOS 安装

### 方法一：官网下载

1. 访问 [code.visualstudio.com](https://code.visualstudio.com) 下载 macOS 版本
2. 解压后将 Visual Studio Code 拖入「应用程序」文件夹
3. 打开应用

### 方法二：Homebrew Cask

```bash
brew install --cask visual-studio-code
```

### Windows 补充

1. 从 [官网](https://code.visualstudio.com) 下载 Windows 安装包
2. 运行安装程序，勾选以下选项：
   - **添加到 PATH**（重要）
   - 注册为代码文件处理器
   - 添加到右键菜单「用 Code 打开」
3. 或使用 `winget install Microsoft.VisualStudioCode`

## 安装 Codex IDE 扩展

### 从扩展市场安装

1. 打开 VS Code
2. 按 `Cmd+Shift+X`（macOS）打开扩展面板
3. 搜索 "Codex"
4. 点击安装

### 从命令行安装

```bash
code --install-extension openai.codex
```

### 配置扩展

安装后，在 VS Code 的扩展设置中：

1. 登录 ChatGPT 账号或配置 API Key
2. 选择默认模型和审批模式
3. 可选：配置快捷键触发 Codex

## 国内用户推荐配置

### 1. 中文语言包

```bash
code --install-extension MS-CEINTL.vscode-language-pack-zh-hans
```

安装后在 VS Code 中按 `Cmd+Shift+P`，输入 "Configure Display Language"，选择 `zh-cn`。

### 2. 同步设置（Settings Sync）

登录 GitHub 或 Microsoft 账号开启设置同步，多台设备间共享配置和扩展。

### 3. 推荐扩展

| 扩展 | 说明 | 安装命令 |
|------|------|----------|
| Codex | AI 编程助手 | `code --install-extension openai.codex` |
| GitLens | Git 增强 | `code --install-extension eamodio.gitlens` |
| Prettier | 代码格式化 | `code --install-extension esbenp.prettier-vscode` |
| ESLint | JS/TS 检查 | `code --install-extension dbaeumer.vscode-eslint` |
| Python | Python 支持 | `code --install-extension ms-python.python` |
| Pylance | Python 智能补全 | `code --install-extension ms-python.vscode-pylance` |

批量安装：

```bash
for ext in openai.codex eamodio.gitlens esbenp.prettier-vscode dbaeumer.vscode-eslint ms-python.python ms-python.vscode-pylance; do
  code --install-extension "$ext"
done
```

### 4. 终端配置

VS Code 内置终端可直接运行 Codex CLI：

```bash
# 在 VS Code 中按 Ctrl+` 打开终端
codex "解释这个项目的结构"
```

推荐将默认终端设置为 Zsh（macOS）：

```json
// settings.json
{
  "terminal.integrated.defaultProfile.osx": "zsh"
}
```

### 5. 字体推荐

编程等宽字体推荐：

- [JetBrains Mono](https://www.jetbrains.com/lp/mono/)（免费）
- [Fira Code](https://github.com/tonsky/FiraCode)（免费，支持连字）
- [Cascadia Code](https://github.com/microsoft/cascadia-code)（微软出品）

安装后配置：

```json
{
  "editor.fontFamily": "JetBrains Mono, Menlo, Monaco, 'Courier New', monospace",
  "editor.fontLigatures": true
}
```

## 验证安装

```bash
# 检查 code 命令可用
code --version

# 检查 Codex 扩展
code --list-extensions | grep codex
```

## 在 VS Code 中使用 Codex

### 方式一：IDE 扩展（推荐）

安装 Codex 扩展后，在编辑器中使用快捷键或侧边栏图标打开 Codex 面板。

### 方式二：内置终端运行 CLI

```bash
# 在 VS Code 终端中直接运行
codex "给 src/utils.ts 添加类型注解"
```

两种方式可以配合使用——IDE 扩展适合快速交互，CLI 适合复杂任务。

## 常见问题

### `code: command not found`

VS Code 未添加到 PATH。打开 VS Code：

1. `Cmd+Shift+P` 打开命令面板
2. 输入 "shell command"
3. 选择 "Shell Command: Install 'code' command in PATH"

### 扩展市场访问慢

扩展市场（Marketplace）国内可直连，通常不需要代理。如果确实慢，检查网络代理配置。

### Codex 扩展无法登录

确保网络能访问 `chatgpt.com`，或配置 API Key 模式。

## 环境就绪

至此，Git、Node.js、Python、VS Code 四件套安装完成。现在可以：

- [开始使用 Codex CLI →](../cli/getting-started)
- [了解 Codex App →](../app/overview)
