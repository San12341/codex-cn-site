---
sidebar_position: 3
title: Python 环境
description: 安装 Python 并配置 pip 国内镜像——MCP 服务器与数据项目的运行基础
---

# Python 环境

Python 不是 Codex CLI 的硬性依赖，但很多场景需要它：MCP 服务器、数据分析、机器学习项目、以及部分 Codex 的自动化工作流。

## 为什么需要 Python

- **MCP 服务器** — 部分 MCP 服务器（如数据库工具）基于 Python
- **项目开发** — 数据科学、后端开发、自动化脚本
- **工具链** — 很多开发工具和 CLI 是 Python 编写的

## 版本选择

| 版本 | 说明 |
|------|------|
| Python 3.12 | 最新稳定版，推荐 |
| Python 3.11 | 兼容性好，大多数库已支持 |
| Python 2.x | 已停止维护，不要使用 |

:::tip
macOS 自带的 Python 版本较旧，建议安装独立的 Python 3.12。
:::

## macOS 安装

### 方法一：Homebrew（推荐）

```bash
# 安装 Python 3.12
brew install python@3.12

# 验证
python3 --version
# Python 3.12.8

pip3 --version
# pip 24.3.1
```

### 方法二：官方安装包

从 [python.org](https://www.python.org/downloads/) 下载 macOS 安装包。

国内下载慢可使用[淘宝镜像](https://registry.npmmirror.com/binary.html?path=python/)。

### 方法三：pyenv（需要多版本切换时）

```bash
# 安装 pyenv
brew install pyenv

# 配置 shell（zsh）
echo 'export PYENV_ROOT="$HOME/.pyenv"' >> ~/.zshrc
echo '[[ -d $PYENV_ROOT/bin ]] && export PATH="$PYENV_ROOT/bin:$PATH"' >> ~/.zshrc
echo 'eval "$(pyenv init -)"' >> ~/.zshrc
source ~/.zshrc

# 安装 Python 3.12
pyenv install 3.12.8
pyenv global 3.12.8

# 验证
python --version
```

### Windows 补充

1. 从 [python.org](https://www.python.org/downloads/) 下载安装包
2. **安装时务必勾选 "Add Python to PATH"**
3. 或使用 `winget install Python.Python.3.12`
4. 国内下载可使用[淘宝镜像](https://registry.npmmirror.com/binary.html?path=python/)

## pip 国内镜像配置

国内直连 PyPI 速度慢，切换到国内镜像。

### 单次使用

```bash
pip install requests -i https://pypi.org/simple/
```

### 永久配置（推荐）

```bash
# 设置默认镜像源
pip config set global.index-url https://pypi.org/simple/

# 验证
pip config get global.index-url
```

常用镜像源：

| 镜像 | 地址 |
|------|------|
| PyPI（官方） | `https://pypi.org/simple/` |
| 清华 | `https://pypi.tuna.tsinghua.edu.cn/simple/` |
| 阿里 | `https://mirrors.aliyun.com/pypi/simple/` |
| 腾讯 | `https://mirrors.tencent.com/pypi/simple/` |

:::tip 恢复官方源
如果镜像源同步延迟导致找不到最新包，切换回官方：`pip config set global.index-url https://pypi.org/simple/`
:::

## 虚拟环境

每个 Python 项目建议使用独立虚拟环境，避免依赖冲突：

```bash
# 在项目目录中创建虚拟环境
python3 -m venv .venv

# 激活虚拟环境
source .venv/bin/activate      # macOS/Linux
# .venv\Scripts\activate       # Windows

# 安装依赖
pip install -r requirements.txt

# 退出虚拟环境
deactivate
```

## 安装 MCP Python SDK（可选）

如果你需要开发 Python 版 MCP 服务器：

```bash
pip install mcp
```

## 验证安装

```bash
# Python 版本
python3 --version

# pip 版本
pip3 --version

# 镜像源配置
pip3 config get global.index-url

# 测试安装
pip3 install requests
python3 -c "import requests; print(requests.__version__)"
```

## 常见问题

### `python: command not found`

macOS 上 `python` 指向 Python 2，使用 `python3` 代替。或创建别名：

```bash
echo 'alias python=python3' >> ~/.zshrc
source ~/.zshrc
```

### `pip: command not found`

使用 `pip3` 代替，或确保 pip 已安装：

```bash
python3 -m ensurepip --upgrade
```

### ` externally-managed-environment`

Homebrew 安装的 Python 3.12+ 默认禁止全局 pip 安装。解决方案：

```bash
# 方案一：使用虚拟环境（推荐）
python3 -m venv .venv && source .venv/bin/activate

# 方案二：使用 pipx 安装 CLI 工具
brew install pipx
pipx install some-cli-tool

# 方案三：强制全局安装（不推荐）
pip3 install --break-system-packages some-package
```

## 下一步

Python 安装完成后，最后安装 [VS Code](./vscode) 编辑器。
