import React, {useState, useEffect, useRef, useCallback} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

/*
  DIRECTION CONTRACT — seed 600bd447
  THESIS: 把文档站首页做成航站楼导视系统：访客是旅客，六大板块是登机口，
  首页是走廊尽头的黄色悬挂指示牌。拒绝的默认排版：居中大标题+特性卡网格。
  OWN-WORLD: 机场黄 #FFCC00 面板 + 碳黑文字 + 黑色嵌入图标块（白色 Lucide 风格
  象形图）+ 细分隔线。导航条=黄底黑字，卡片=黑底黄字编号条。全站无渐变无阴影
  彩色光晕，深度只来自黑色实底面板的层叠。
  STORY: 访客三秒内明白这是 Codex 中文文档、知道去哪个"登机口"、点击进入。
  首屏即完成全部说服：黄牌上是产品名与两个主 CTA（CLI/App），
  下方即时可复制安装命令，再往下是六块登机口指示牌（每块=板块入口），
  最后黑色横带收尾（案例+社区）。
  FIRST VIEWPORT: 顶部黄色导航（Docusaurus navbar 已有）；首屏一块全宽黄色
  悬挂牌：左端巨型左箭头 → 中间黑色图标块+超大黑字标题「Codex 中文文档」
  + 副标题 + 黑底白字 CTA ×2 + 安装命令条；右端巨型右箭头+垂直分隔线。
  下方紧接黑底黄字的"航班信息"条（marquee 式滚动最新内容）。
  FORM: 机场导视牌（wayfinding sign band），候选列表第 3 位，seed 600bd447。
  FINISH: unreviewed and undocumented is unfinished; this build ends with the
  finish review, the verdict, and DESIGN.md.
*/

// ============ Icons (Lucide-style, stroke 1.5-2, 24x24) ============
const sw = {fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

const IconTerminal = (
  <svg viewBox="0 0 24 24" {...sw}>
    <polyline points="4 17 10 11 4 5" />
    <line x1="12" y1="19" x2="20" y2="19" />
  </svg>
);

const IconApp = (
  <svg viewBox="0 0 24 24" {...sw}>
    <rect width="14" height="20" x="5" y="2" rx="2" />
    <path d="M12 18h.01" />
  </svg>
);

const IconBook = (
  <svg viewBox="0 0 24 24" {...sw}>
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
  </svg>
);

const IconLayers = (
  <svg viewBox="0 0 24 24" {...sw}>
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
  </svg>
);

const IconCompass = (
  <svg viewBox="0 0 24 24" {...sw}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
  </svg>
);

const IconFlask = (
  <svg viewBox="0 0 24 24" {...sw}>
    <path d="M10 2v7.31" />
    <path d="M14 9.3V2" />
    <path d="M8.5 2h7" />
    <path d="M14 9.3a6.5 6.5 0 1 1-4 0" />
    <path d="M5.52 16h12.96" />
  </svg>
);

const IconWrench = (
  <svg viewBox="0 0 24 24" {...sw}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const IconGithub = (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const IconArrowLeft = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5" />
    <path d="m12 19-7-7 7-7" />
  </svg>
);

const IconArrowRight = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const IconCheck = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const IconCopy = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
  </svg>
);

const IconPlane = (
  <svg viewBox="0 0 24 24" {...sw}>
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  </svg>
);

// ============ Copy button ============
function CopyButton() {
  const [copied, setCopied] = useState(false);
  const onCopy = useCallback(() => {
    try {
      navigator.clipboard.writeText('npm install -g @openai/codex');
    } catch (e) {
      /* noop */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);
  return (
    <button className="sign-copy" onClick={onCopy} aria-label="复制安装命令" type="button">
      {copied ? '已复制' : '复制'}
      {copied ? IconCheck : IconCopy}
    </button>
  );
}

// ============ Sign board data ============
const gates = [
  {
    code: 'A1',
    title: '新手教程',
    desc: '从零开始的学习路线：订阅、安装、第一个任务',
    href: '/docs/tutorial/learning-path',
    icon: IconCompass,
    meta: '7 篇',
  },
  {
    code: 'B2',
    title: '环境准备',
    desc: 'Git、Node.js、Python、VS Code 四件套安装',
    href: '/docs/setup/git',
    icon: IconLayers,
    meta: '4 篇',
  },
  {
    code: 'C3',
    title: 'Codex CLI',
    desc: '终端工具：安装、配置、审批模式、MCP、自动化',
    href: '/docs/cli/getting-started',
    icon: IconTerminal,
    meta: '14 篇',
  },
  {
    code: 'D4',
    title: 'Codex App',
    desc: '桌面应用：Worktree、自动化任务、内置浏览器',
    href: '/docs/app/overview',
    icon: IconApp,
    meta: '12 篇',
  },
  {
    code: 'E5',
    title: '核心概念',
    desc: '沙箱、认证、配置文件、MCP、Agent Skills',
    href: '/docs/shared/sandbox',
    icon: IconBook,
    meta: '5 篇',
  },
  {
    code: 'F6',
    title: '实战案例',
    desc: '15 个可复现案例：飞书、Obsidian、CI 自动修复',
    href: '/docs/examples/overview',
    icon: IconFlask,
    meta: '15 篇',
  },
];

const departures = [
  {code: 'CDX 001', dest: '学习路线总览', gate: 'A1', status: '指南', href: '/docs/tutorial/learning-path'},
  {code: 'CDX 003', dest: '订阅与注册指南', gate: 'A3', status: '指南', href: '/docs/tutorial/subscribe'},
  {code: 'CDX 101', dest: 'CLI 快速开始', gate: 'C1', status: '指南', href: '/docs/cli/getting-started'},
  {code: 'CDX 201', dest: 'Codex App 概览', gate: 'D1', status: '指南', href: '/docs/app/overview'},
  {code: 'CDX 601', dest: '案例库总览', gate: 'F1', status: '案例', href: '/docs/examples/overview'},
  {code: 'CDX 615', dest: 'Codex 接入飞书群聊', gate: 'F6', status: '新案例', href: '/docs/examples/lark-bridge'},
];

// ============ Page ============
export default function Home(): React.ReactElement {
  const {siteConfig} = useDocusaurusContext();
  void siteConfig;

  return (
    <Layout
      title="Codex CLI 中文文档、安装教程与社区"
      description="OpenAI Codex CLI 中文文档与安装教程：快速上手、配置指南、MCP 集成、提示词工程与国内使用实践。"
    >
      <main className="terminal-home">
        {/* ===== Hero sign band ===== */}
        <section className="sign-band" aria-label="Codex 中文文档">
          <div className="sign-board">
            <div className="sign-arrow sign-arrow--left" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </div>

            <div className="sign-main">
              <div className="sign-heading">
                <span className="sign-pictogram">{IconPlane}</span>
                <div>
                  <h1 className="sign-title">Codex 中文文档</h1>
                  <p className="sign-sub">终端 CLI 与桌面 App 的完整中文教程 · 社区维护 · 开源 MIT</p>
                </div>
              </div>

              <div className="sign-install">
                <span className="sign-install-prefix">$</span>
                <code className="sign-install-cmd">npm install -g @openai/codex</code>
                <CopyButton />
              </div>

              <div className="sign-cta">
                <Link to="/docs/cli/getting-started" className="sign-btn sign-btn--primary">
                  开始使用 CLI
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
                <Link to="/docs/app/overview" className="sign-btn sign-btn--secondary">
                  {IconApp}
                  了解 Codex App
                </Link>
              </div>
            </div>

            <div className="sign-divider" aria-hidden="true" />

            <div className="sign-arrow sign-arrow--right" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </div>
        </section>

        {/* ===== Departures strip ===== */}
        <section className="departures" aria-label="热门入口">
          <div className="departures-label">
            <span className="departures-label-dot" aria-hidden="true" />
            热门出发
          </div>
          <div className="departures-list">
            {departures.map((d, i) => (
              <Link to={d.href} key={i} className="departure">
                <span className="departure-code">{d.code}</span>
                <span className="departure-dest">{d.dest}</span>
                <span className="departure-gate">{d.gate}</span>
                <span className={`departure-status departure-status--${d.status === '新案例' ? 'new' : 'ok'}`}>{d.status}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== Gates ===== */}
        <section className="gates" aria-label="内容板块">
          <h2 className="gates-heading">按登机口前往</h2>
          <p className="gates-sub">六个板块，覆盖从入门到实战的完整路径</p>

          <div className="gates-grid">
            {gates.map((g, i) => (
              <Link to={g.href} key={i} className="gate">
                <div className="gate-code-bar">
                  <span className="gate-code">{g.code}</span>
                  <span className="gate-meta">{g.meta}</span>
                </div>
                <div className="gate-body">
                  <span className="gate-pictogram">{g.icon}</span>
                  <div>
                    <h3 className="gate-title">{g.title}</h3>
                    <p className="gate-desc">{g.desc}</p>
                  </div>
                </div>
                <div className="gate-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ===== Black close band ===== */}
        <section className="close-band" aria-label="社区">
          <div className="close-inner">
            <div className="close-text">
              <h2 className="close-title">社区维护，持续更新</h2>
              <p className="close-desc">
                本站为非官方社区文档，内容来自真实操作验证。欢迎通过 GitHub 参与共建——纠错、翻译、提交新案例。
              </p>
            </div>
            <div className="close-actions">
              <a href="https://github.com/openai/codex" className="close-btn">
                {IconGithub}
                openai/codex
              </a>
              <Link to="/docs/examples/overview" className="close-btn close-btn--ghost">
                {IconFlask}
                浏览实战案例
              </Link>
            </div>
          </div>
          <div className="close-fineprint">
            <span>Codex 中文社区</span>
            <span>非官方文档 · OpenAI 和 Codex 是 OpenAI 的商标</span>
          </div>
        </section>
      </main>
    </Layout>
  );
}
