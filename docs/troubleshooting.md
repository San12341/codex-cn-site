---
sidebar_position: 12
title: 故障排除
description: 常见问题与解决方案
---

# 故障排除

## 安装失败

### npm 权限错误

```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### 国内网络超时

```bash
npm install -g @openai/codex --registry=https://registry.npmmirror.com
```

## API 连接失败

### 检查 Key

```bash
echo $OPENAI_API_KEY
```

### 网络问题

如果你在国内，可能需要配置代理：

```bash
export HTTPS_PROXY=http://127.0.0.1:7890
```

或使用兼容的第三方 API：

```bash
export OPENAI_BASE_URL=https://your-relay.com/v1
```

## Node 版本过低

```bash
node -v  # 需要 >= 20
```

推荐使用 nvm 管理版本：

```bash
nvm install 22
nvm use 22
```
