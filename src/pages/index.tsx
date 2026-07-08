import React, {useState, useEffect, useRef, useCallback} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

// ============ Reveal on scroll hook ============
function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setShown(true);
      return;
    }
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !(typeof IntersectionObserver !== 'undefined')) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      {threshold: 0.12, rootMargin: '0px 0px -40px 0px'},
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return {ref, shown};
}

// Reveal wrapper component
function Reveal({children, className = '', as: Tag = 'div'}: {children: React.ReactNode; className?: string; as?: any}) {
  const {ref, shown} = useReveal<HTMLDivElement>();
  return (
    <Tag ref={ref} className={`aurora-reveal ${shown ? 'aurora-reveal--in' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

// ============ Copy button ============
function CopyButton() {
  const [copied, setCopied] = useState(false);
  const onCopy = useCallback(() => {
    const cmd = 'npm install -g @openai/codex';
    try {
      navigator.clipboard.writeText(cmd);
    } catch (e) {
      /* noop */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);
  return (
    <button
      className={`aurora-copy ${copied ? 'aurora-copy--copied' : ''}`}
      onClick={onCopy}
      aria-label="复制安装命令"
      type="button"
    >
      {copied ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>
      )}
      <span>{copied ? '已复制' : '复制'}</span>
    </button>
  );
}

// ============ Glow button (radial gradient follow) ============
function GlowButton({href, to, children, variant = 'primary'}: {href?: string; to?: string; children: React.ReactNode; variant?: 'primary' | 'secondary'}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  }, []);
  const cls = `aurora-btn aurora-btn--${variant}`;
  if (to) {
    return (
      <Link ref={ref} to={to} className={cls} onMouseMove={onMouseMove}>
        {children}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href} className={cls} onMouseMove={onMouseMove}>
      {children}
    </a>
  );
}

// ============ Feature card with 3D tilt ============
function FeatureCard({icon, title, desc, tag}: {icon: React.ReactNode; title: string; desc: string; tag: string}) {
  const ref = useRef<HTMLDivElement>(null);
  const {ref: revealRef, shown} = useReveal<HTMLDivElement>();

  // Combine refs
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      (ref as any).current = node;
      (revealRef as any).current = node;
    },
    [revealRef],
  );

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = ref.current;
    if (!card) return;
    const maxTilt = 8;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = (0.5 - py) * 2 * maxTilt;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    card.style.setProperty('--mx', `${px * 100}%`);
    card.style.setProperty('--my', `${py * 100}%`);
  }, []);

  const onMouseLeave = useCallback(() => {
    const card = ref.current;
    if (!card) return;
    card.style.transform = '';
  }, []);

  return (
    <div
      ref={setRef}
      className={`aurora-feature aurora-reveal ${shown ? 'aurora-reveal--in' : ''}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="aurora-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <span className="aurora-tag">{tag}</span>
    </div>
  );
}

// ============ Blob parallax hero bg ============
function HeroBlobs() {
  const bgRef = useRef<HTMLDivElement>(null);
  const blobsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
    if (reduce || !finePointer) return;

    let mx = 0,
      my = 0,
      curX = 0,
      curY = 0,
      raf = 0;
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      curX += (mx - curX) * 0.06;
      curY += (my - curY) * 0.06;
      blobsRef.current.forEach((b) => {
        if (!b) return;
        const d = parseFloat(b.getAttribute('data-depth') || '14');
        b.style.marginLeft = `${curX * d}px`;
        b.style.marginTop = `${curY * d}px`;
      });
      if (bgRef.current) {
        bgRef.current.style.transform = `translate(${curX * 6}px, ${curY * 6}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="aurora-hero-bg" ref={bgRef}>
      <div className="aurora-blob aurora-blob--1" data-depth="14" ref={(el) => (blobsRef.current[0] = el!)} />
      <div className="aurora-blob aurora-blob--2" data-depth="22" ref={(el) => (blobsRef.current[1] = el!)} />
      <div className="aurora-blob aurora-blob--3" data-depth="10" ref={(el) => (blobsRef.current[2] = el!)} />
    </div>
  );
}

// ============ Count-up stat ============
function StatItem({target, suffix, skip, label}: {target: number; suffix: string; skip?: boolean; label: string}) {
  const numRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    if (skip) return;
    const el = wrapRef.current;
    if (!el) return;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      doneRef.current = true;
      if (numRef.current) {
        numRef.current.textContent = target >= 1000 ? `${target / 1000}K+` : `${target}${suffix}`;
      }
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !doneRef.current) {
            doneRef.current = true;
            const start = performance.now();
            const dur = 1500;
            const fmt = (v: number) => {
              if (target >= 1000) return `${Math.round(v / 1000)}K+`;
              return `${Math.round(v)}${suffix}`;
            };
            const step = (now: number) => {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              if (numRef.current) numRef.current.textContent = fmt(target * eased);
              if (p < 1) requestAnimationFrame(step);
              else if (numRef.current)
                numRef.current.textContent = target >= 1000 ? `${target / 1000}K+` : `${target}${suffix}`;
            };
            requestAnimationFrame(step);
            io.unobserve(e.target);
          }
        });
      },
      {threshold: 0.5},
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, suffix, skip]);

  return (
    <div className="aurora-stat" ref={wrapRef}>
      <div className="aurora-stat-num" ref={numRef}>
        {skip ? '∞' : '0'}
      </div>
      <div className="aurora-stat-label">{label}</div>
    </div>
  );
}

// ============ Icons ============
const IconSparkle = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.503A1 1 0 0 0 9 14.566l-5.286-1.301a1 1 0 0 1 0-1.93L9 10.034a1 1 0 0 0 .937-.937l1.301-5.286a1 1 0 0 1 1.93 0L14.466 9a1 1 0 0 0 .937.937l5.286 1.301a1 1 0 0 1 0 1.93L15.503 14.466a1 1 0 0 0-.937.937l-1.301 5.286a1 1 0 0 1-1.93 0z" />
    <path d="M20 3v4" />
    <path d="M22 5h-4" />
    <path d="M4 17v2" />
    <path d="M5 18H3" />
  </svg>
);

const IconArrowRight = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const IconDoc = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);

const IconCheck = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

// Feature icons
const IconBrain = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
    <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
    <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
    <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
    <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
    <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
    <path d="M6 18a4 4 0 0 1-1.967-.516" />
    <path d="M19.967 17.484A4 4 0 0 1 18 18" />
  </svg>
);

const IconShield = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const IconLink = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const IconModels = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" stroke="currentColor" />
    <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" stroke="currentColor" />
    <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" stroke="currentColor" />
    <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" stroke="currentColor" />
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
  </svg>
);

const IconBolt = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
  </svg>
);

const IconGlobe = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

// Marquee icons
const IconBoltSmall = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
  </svg>
);
const IconPalette = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.5c2.8 0 5-2.2 5-5C22 6 17.5 2 12 2z" />
    <circle cx="6.5" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="9.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="14.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="17.5" cy="11.5" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);
const IconCog = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const IconPhone = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
);
const IconServer = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="10" x="3" y="11" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v4" />
    <line x1="8" x2="8" y1="16" y2="16" />
    <line x1="16" x2="16" y1="16" y2="16" />
  </svg>
);
const IconWrench = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);
const IconSearch = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="m9 15 2 2 4-4" />
  </svg>
);
const IconRocket = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-3.16.1z" />
    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v3s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);
const IconUsers = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
    <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
    <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
    <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
  </svg>
);

// ============ Data ============
const features = [
  {
    icon: IconBrain,
    title: '深度上下文理解',
    desc: '自动读取项目结构、依赖配置和代码文件。理解你的技术栈、编码规范和项目约定，给出的建议贴合实际。',
    tag: 'AGENTS.md',
  },
  {
    icon: IconShield,
    title: '分层安全控制',
    desc: '三种审批模式——从只读建议到全自动执行。你完全掌控 AI 的每一步操作，沙箱模式确保系统安全。',
    tag: 'Sandbox',
  },
  {
    icon: IconLink,
    title: 'MCP 无限扩展',
    desc: '通过 Model Context Protocol 连接数据库、GitHub、浏览器、Slack 等外部工具，Codex 的能力没有上限。',
    tag: 'MCP',
  },
  {
    icon: IconModels,
    title: '多模型自由切换',
    desc: 'OpenAI GPT、o 系列、Claude、Gemini、DeepSeek、本地 Ollama——支持任意 OpenAI 兼容接口，按需切换。',
    tag: 'Multi-Model',
  },
  {
    icon: IconBolt,
    title: '终端原生执行',
    desc: 'CLI 在终端中执行命令、运行测试、修改文件；App 提供可视化界面和多线程并行。两种形态共享同一个底层引擎。',
    tag: 'CLI + App',
  },
  {
    icon: IconGlobe,
    title: '中文用户友好',
    desc: 'npm 镜像加速、API 代理指南、国产模型适配方案——专为中文用户编写的落地实践文档。',
    tag: '中文优先',
  },
];

const marqueeItems = [
  {icon: IconBoltSmall, label: 'Web 开发'},
  {icon: IconPalette, label: '数据科学'},
  {icon: IconCog, label: 'DevOps'},
  {icon: IconPhone, label: '移动应用'},
  {icon: IconServer, label: 'API 设计'},
  {icon: IconWrench, label: '调试排错'},
  {icon: IconSearch, label: '代码审查'},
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
      <main>
        {/* ===== Hero ===== */}
        <div className="aurora-hero">
          <HeroBlobs />
          <div className="aurora-hero-content">
            <Reveal className="aurora-pill">
              {IconSparkle}
              <span>v0.1 已发布 · 开源 MIT</span>
            </Reveal>

            <Reveal>
              <h1 className="aurora-h1">
                AI 编程
                <br />
                <span className="aurora-grad-text">尽在指尖</span>
              </h1>
            </Reveal>

            <Reveal>
              <p className="aurora-hero-sub">
                OpenAI 出品的 AI 编程助手——终端 CLI 工具与桌面 App 应用双形态。理解你的项目，生成代码，修复 bug，多线程并行——像有一个永远在线的搭档。
              </p>
            </Reveal>

            <Reveal>
              <div className="aurora-install-card">
                <span className="aurora-prefix">$</span>
                <span className="aurora-cmd">npm install -g @openai/codex</span>
                <CopyButton />
              </div>
            </Reveal>

            <Reveal>
              <div className="aurora-actions">
                <GlowButton to="/docs/cli/getting-started" variant="primary">
                  开始使用 CLI
                  {IconArrowRight}
                </GlowButton>
                <GlowButton to="/docs/app/overview" variant="secondary">
                  {IconDoc}
                  了解 Codex App
                </GlowButton>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ===== Marquee ===== */}
        <Reveal className="aurora-marquee">
          <div className="aurora-marquee-label">支持的开发场景</div>
          <div className="aurora-marquee-items">
            {marqueeItems.map((m, i) => (
              <span key={i}>
                {m.icon}
                {m.label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* ===== Features ===== */}
        <div className="aurora-section" id="features">
          <Reveal>
            <div className="aurora-section-label">核心能力</div>
          </Reveal>
          <Reveal>
            <h2 className="aurora-section-title">不止是代码补全</h2>
          </Reveal>
          <Reveal>
            <p className="aurora-section-desc">
              Codex 是一个完整的终端 AI 编程系统，从理解到执行一气呵成
            </p>
          </Reveal>

          <div className="aurora-features">
            {features.map((f, i) => (
              <FeatureCard key={i} {...f} />
            ))}
          </div>
        </div>

        {/* ===== Big Feature ===== */}
        <div className="aurora-section" id="how" style={{paddingTop: 0}}>
          <div className="aurora-big-feature">
            <Reveal className="aurora-big-feature-text">
              <h3>从想法到代码，只需一句话</h3>
              <p>
                Codex 不是代码补全工具，也不是聊天机器人。它是一个能理解意图、规划步骤、执行操作的 AI 编程搭档。
              </p>
              <ul>
                <li>{IconCheck} 用自然语言描述需求</li>
                <li>{IconCheck} 自动分析项目上下文</li>
                <li>{IconCheck} 生成方案并逐步执行</li>
                <li>{IconCheck} 运行测试验证结果</li>
              </ul>
            </Reveal>

            <Reveal className="aurora-big-feature-visual">
              <div className="aurora-browser">
                <div className="aurora-browser-line">
                  <span style={{color: '#6366f1'}}>$</span> codex{' '}
                  <span style={{color: '#a855f7'}}>"给用户模型添加邮箱验证"</span>
                </div>
                <div className="aurora-browser-line" style={{color: '#64748b'}}>
                  → 分析 User model ...
                </div>
                <div className="aurora-browser-line" style={{color: '#64748b'}}>
                  → 检查现有测试 ...
                </div>
                <div className="aurora-browser-line">
                  <span className="aurora-highlight">{IconCheck}</span> 添加 emailVerified 字段
                </div>
                <div className="aurora-browser-line">
                  <span className="aurora-highlight">{IconCheck}</span> 创建验证 token 工具
                </div>
                <div className="aurora-browser-line">
                  <span className="aurora-highlight">{IconCheck}</span> 修改注册流程
                </div>
                <div className="aurora-browser-line">
                  <span className="aurora-highlight">{IconCheck}</span> 补充测试用例
                </div>
                <div className="aurora-browser-line" style={{color: '#06b6d4'}}>
                  → 运行测试: 12 passed ✓
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* ===== Stats ===== */}
        <div className="aurora-stats">
          <Reveal>
            <StatItem target={2} suffix=" 种" label="CLI + App" />
          </Reveal>
          <Reveal>
            <StatItem target={3} suffix="+" label="审批模式" />
          </Reveal>
          <Reveal>
            <StatItem target={0} suffix="∞" skip label="MCP 扩展" />
          </Reveal>
          <Reveal>
            <StatItem target={100} suffix="%" label="开源" />
          </Reveal>
        </div>

        {/* ===== CTA ===== */}
        <div className="aurora-cta">
          <div className="aurora-cta-bg" />
          <Reveal>
            <h2 className="aurora-grad-text">开始你的第一个 AI 编程任务</h2>
          </Reveal>
          <Reveal>
            <p>安装只需 30 秒，5 分钟内完成第一次对话</p>
          </Reveal>
          <Reveal>
            <div className="aurora-actions" style={{position: 'relative'}}>
              <GlowButton to="/docs/cli/getting-started" variant="primary">
                {IconRocket}
                快速开始 CLI
              </GlowButton>
              <GlowButton to="/docs/app/overview" variant="secondary">
                {IconDoc}
                下载 Codex App
              </GlowButton>
              <GlowButton href="https://github.com/openai/codex" variant="secondary">
                {IconUsers}
                加入社区
              </GlowButton>
            </div>
          </Reveal>
        </div>
      </main>
    </Layout>
  );
}
