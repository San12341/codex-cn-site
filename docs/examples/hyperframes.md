---
sidebar_position: 5
title: HyperFrames：用代码生成动画视频
description: HTML/CSS/JS 轻量化视频生成
---

# HyperFrames：用代码生成动画视频

## 背景

传统视频制作需要专业软件和大量手动关键帧工作。**HyperFrames** 是一种用 HTML + CSS + JavaScript 代码描述动画、再渲染成视频的轻量化方案。配合 Codex，你可以用自然语言描述想要的动画效果，让 AI 直接生成可运行的代码并导出 MP4/GIF。

适用场景：

- 产品宣传动画、Logo 动画
- 教学演示（算法流程、数据可视化）
- 社交媒体短视频素材
- 加载动画、过渡效果原型

## 环境

| 依赖 | 要求 |
|------|------|
| Codex App / CLI | 支持 Skills / MCP 的版本 |
| Node.js | ≥ 18 |
| 渲染工具 | Puppeteer 或 FFmpeg（HyperFrames 会提示安装） |
| 浏览器 | Chromium（Puppeteer 会自动下载） |

## 操作步骤

### 1. 安装 HyperFrames 插件

在 Codex CLI 中：

```bash
codex skill install hyperframes
```

或通过 MCP 方式（取决于你使用的 HyperFrames 发行版）：

```bash
codex mcp add hyperframes -- npx -y @hyperframes/mcp@latest
```

### 2. 描述你想要的动画

在 Codex 中用自然语言描述：

```text
用 HyperFrames 生成一个 10 秒的动画视频：
- 前 3 秒：黑色背景上出现 "Hello, Codex" 文字，淡入效果
- 中间 4 秒：文字向上移动，背景渐变为深蓝色
- 最后 3 秒：出现一个旋转的立方体线框
输出 MP4，分辨率 1920x1080，帧率 30。
```

### 3. Codex 生成代码并预览

Codex 会：

1. 生成一个 HTML 文件，包含 CSS 动画和必要的 JS 逻辑。
2. 用 Puppeteer 打开该 HTML 并逐帧截图。
3. 用 FFmpeg 把帧序列合成 MP4。

你可以在浏览器中先预览 HTML 文件确认效果，再让 Codex 渲染成视频。

### 4. 迭代技巧

迭代时，**描述具体改动**，而不是让 AI 全部重做：

```text
把文字改成白色，字体换成 Inter，旋转速度放慢一倍。
```

```text
背景渐变改成从 #1e3a8a 到 #0f172a，方向从上到下。
```

每次迭代后先看 HTML 预览，满意后再渲染最终视频，能显著节省时间。

## 验证方法

- ✅ 生成的 HTML 文件在浏览器中打开，动画效果符合描述。
- ✅ 输出的 MP4 文件时长与请求一致。
- ✅ 用 `ffprobe output.mp4` 检查分辨率和帧率正确。
- ✅ 视觉检查：文字、颜色、动画时序无误。

## 风险提醒

:::warning
- **渲染耗时**：复杂动画逐帧渲染可能较慢，建议先用低分辨率预览，最终再用高分辨率渲染。
- **字体许可**：商用场景注意字体的版权许可，优先使用开源字体（Inter、思源黑体等）。
- **素材版权**：动画中引用的图片、图标需确认授权。
- **文件体积**：高帧率 + 高分辨率会导致 MP4 文件较大，注意按用途选择参数。
:::
