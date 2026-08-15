# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

中文开发者与编程学习者（主力），以及想把 Codex 用进知识工作流的非开发者（产品、运营、医学科研、技术写作）。他们多数在中国大陆，网络环境受限，需要镜像加速、代理与订阅支付的落地指引。

## Product Purpose

Codex 中文社区（codex-cn.org）是一个社区维护的非官方中文文档站，帮助中文用户完整地学会安装、配置和使用 OpenAI Codex（CLI + 桌面 App）。成功 = 访客能在几分钟内找到自己场景的入门路径，并照着教程跑通第一个任务。

## Positioning

为中文场景重写的 Codex 教程——不是翻译，而是包含国内镜像、代理、订阅支付（礼品卡方案）、第三方 API 方案与 15 个本土实战案例（飞书、Obsidian、临床文献等）的落地文档。

## Operating Context

- Docusaurus 3 静态站点，部署目标 codex-cn.org
- 内容板块：新手教程（7篇）、环境准备（4篇）、Codex CLI（14篇）、Codex App（12篇）、核心概念（5篇）、实战案例（15篇）
- 用户通过导航栏六个板块 + FAQ 访问内容

## Capabilities and Constraints

- 必须保留：现有六板块导航（新手教程/环境准备/Codex CLI/Codex App/核心概念/实战案例）、FAQ 链接、GitHub 链接
- 首页是 Docusaurus 自定义页面（src/pages/index.tsx），可完全自定义
- 用户已确认的强约束（品牌承诺）：
  - 文档/站点配色纪律：单一主色 indigo (#4F46E5) 只用于导航/链接/当前位置；中性 slate 色阶用于表面/边框/正文；功能色仅作 admonition 左边框
  - 面向用户的产品 UI 中禁止使用 emoji 作为图标，必须使用 Lucide 风格内联 SVG（stroke 1.5px, 24×24 viewBox）
  - 宁删勿加：干净的页面读起来专业

## Brand Commitments

- 站名：Codex 中文社区
- 非官方社区维护立场（页脚已声明）
- 中文优先的表达

## Product Principles

1. 入口清晰：六板块内容各得其所，首页的首要工作是分流
2. 中文落地：每条路径都考虑国内网络/支付/镜像现实
3. 宁删勿加：克制、精确、读起来专业
4. 案例可信：实战案例来自真实操作，可复现

## Accessibility & Inclusion

无既定标准要求；遵循对比度 ≥4.5:1 与键盘可达。
