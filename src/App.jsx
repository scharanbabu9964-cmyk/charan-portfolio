import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Flame,
  GitBranch,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CORE_STACK_GRID,
  EDUCATION,
  EXPERIENCE,
  HERO_CODE_TABS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS
} from './data/portfolioData';
import StarfieldBlackHoleCanvas from './components/StarfieldBlackHoleCanvas';
import StaticCircuitFallback from './components/StaticCircuitFallback';
import ProjectModal from './components/ProjectModal';
import EmailModal from './components/EmailModal';

gsap.registerPlugin(ScrollTrigger);

const CircuitScene = lazy(() => import('./components/CircuitScene'));
const CubeCluster3D = lazy(() =>
  import('./components/Bento3DVisuals').then((m) => ({ default: m.CubeCluster3D }))
);
const DottedGlobe3D = lazy(() =>
  import('./components/Bento3DVisuals').then((m) => ({ default: m.DottedGlobe3D }))
);

function isWebGLAvailable() {
  try {
    const c = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function EclipseRuneSigil({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
      <path d="M12 2L17 8L12 13L7 8L12 2Z" />
      <path d="M12 13L17 18L12 22L7 18L12 13Z" />
      <path d="M12 2V22" />
      <path d="M6.5 8.5L17.5 17.5" />
      <path d="M17.5 8.5L6.5 17.5" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: '3D Architecture' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
];

export default function App() {
  const [theme, setTheme] = useState('berserk');
  const [activeNav, setActiveNav] = useState('overview');
  const [activeCodeTab, setActiveCodeTab] = useState(HERO_CODE_TABS[0].id);
  const [selectedProject, setSelectedProject] = useState(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [motionPaused, setMotionPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ['overview', 'architecture', 'projects', 'skills', 'contact'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 48%',
          end: 'bottom 45%',
          onEnter: () => setActiveNav(id),
          onEnterBack: () => setActiveNav(id)
        });
      });
    });
    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    setActiveNav(id);
    const map = { experience: 'overview', education: 'overview', hub: 'architecture' };
    const el = document.getElementById(map[id] || id);
    if (el) el.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
  };

  const currentTab = HERO_CODE_TABS.find((t) => t.id === activeCodeTab) || HERO_CODE_TABS[0];
  const isBerserk = theme === 'berserk';

  const fallback3DCircuit = (
    <StaticCircuitFallback activeSection={activeNav} onSelectSection={scrollToSection} />
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-void)] text-slate-100">
      <StarfieldBlackHoleCanvas paused={motionPaused} theme={theme} />

      <a
        href="#hero-title"
        className="fixed -top-24 left-4 z-50 rounded-lg bg-white px-4 py-2 font-mono text-xs font-bold text-black focus:top-4"
      >
        Skip to main content
      </a>

      {/* Floating Top Bar */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--card-border)] bg-black/75 px-3.5 py-2 backdrop-blur-xl">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="eclipse-sphere flex h-8 w-8 items-center justify-center rounded-full border border-[var(--card-border-hover)] font-mono text-[11px] font-bold text-white">
              SCB
            </span>
            <span className="font-display text-sm font-bold text-white">S Charan Babu</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active ? 'bg-white/10 text-white ring-1 ring-[var(--card-border-hover)]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'berserk' ? 'violet' : 'berserk'))}
              title="Toggle between Berserk Crimson Eclipse and Cosmic Violet theme"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-black/70 px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[var(--card-border-hover)]"
            >
              {isBerserk ? (
                <Flame className="h-3.5 w-3.5 text-red-500" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3.5 w-3.5 text-purple-400" aria-hidden="true" />
              )}
              <span>{isBerserk ? 'ECLIPSE' : 'COSMIC'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMotionPaused((p) => !p)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[var(--card-border)] bg-black/70 px-2.5 py-1 font-mono text-[11px] text-slate-200 hover:border-[var(--card-border-hover)]"
            >
              {motionPaused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
              <span>{motionPaused ? 'PLAY 3D' : 'PAUSE 3D'}</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* 1. HERO: BLACK SUN ECLIPSE + INTERACTIVE CODING TELEMETRY */}
        <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16" aria-labelledby="hero-title">
          {/* Concentric Orbital Rings & Glowing Eclipse Sphere */}
          <div aria-hidden="true" className="pointer-events-none relative mx-auto mb-6 flex justify-center">
            <div className="absolute -top-10 h-[360px] w-[360px] rounded-full border border-[var(--card-border)] sm:h-[440px] sm:w-[440px]" />
            <div className="absolute -top-24 h-[480px] w-[480px] rounded-full border border-dashed border-[var(--card-border)] opacity-70 sm:h-[580px] sm:w-[580px]" />
            <div className="eclipse-sphere h-56 w-56 rounded-full sm:h-72 sm:w-72" />
          </div>

          <div className="relative -mt-44 text-center sm:-mt-56">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border-hover)] bg-black/85 px-3.5 py-1 font-mono text-[11px] text-slate-200">
              {isBerserk && <EclipseRuneSigil className="h-3.5 w-3.5 text-red-500" />}
              <span>BCA GRADUATE 2026 · BENGALURU · 8.22 CGPA</span>
            </span>

            <h1
              id="hero-title"
              tabIndex={-1}
              className="gradient-text mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight sm:text-6xl"
            >
              Engineering Resilient Code, Pipelines &amp; AI.
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              S Charan Babu — building Java/Spring Boot &amp; Node.js backend APIs, CI/CD-gated Docker deployments, and
              automated Python ML workflows.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-white px-5 py-2 text-sm font-semibold text-black hover:bg-slate-200"
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>Explore Code &amp; Projects</span>
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--card-border-hover)] bg-black/85 px-5 py-2 text-sm font-semibold text-white hover:bg-white/5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                onClick={() => setEmailModalOpen(true)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/25 bg-black/75 px-5 py-2 text-sm font-semibold text-white hover:border-[var(--accent-2)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </button>
            </div>
          </div>

          {/* Interactive Coding & Telemetry Dashboard Mockup */}
          <div className="bento-card mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/75 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="ml-2 font-mono text-[11px] text-slate-400">dev-telemetry // workspace</span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Select code telemetry view">
                {HERO_CODE_TABS.map((tab) => {
                  const selected = tab.id === activeCodeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCodeTab(tab.id)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        selected ? 'btn-accent text-white' : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {tab.file}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 p-4 sm:grid-cols-12 sm:p-5">
              <div className="space-y-3 sm:col-span-5">
                <div className="rounded-xl border border-white/10 bg-[var(--bg-inset)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-slate-400">{currentTab.metricA.label}</span>
                    <span className="font-mono text-[10px] text-[var(--accent-warm)]">{currentTab.metricA.delta}</span>
                  </div>
                  <p className="mt-1 text-2xl font-bold text-white">{currentTab.metricA.value}</p>
                  <svg viewBox="0 0 220 42" className="mt-2 h-9 w-full" aria-hidden="true">
                    <path
                      d="M0,34 L35,28 L72,30 L110,18 L148,22 L185,10 L220,6"
                      fill="none"
                      stroke={isBerserk ? '#ef4444' : '#a855f7'}
                      strokeWidth="2.2"
                    />
                    <path
                      d="M0,34 L35,28 L72,30 L110,18 L148,22 L185,10 L220,6 L220,42 L0,42 Z"
                      fill={isBerserk ? 'rgba(220,38,38,0.18)' : 'rgba(168,85,247,0.16)'}
                    />
                  </svg>
                </div>

                <div className="rounded-xl border border-white/10 bg-[var(--bg-inset)] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] text-slate-400">{currentTab.metricB.label}</span>
                    <span className="font-mono text-[10px] text-[var(--accent-2)]">{currentTab.metricB.delta}</span>
                  </div>
                  <p className="mt-1 text-2xl font-bold text-white">{currentTab.metricB.value}</p>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[var(--bg-inset)] p-4 sm:col-span-7">
                <p className="mb-2 font-mono text-[11px] text-[var(--accent-2)]">{currentTab.file}</p>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                  {currentTab.code.map((line, i) => (
                    <div key={i} className="whitespace-nowrap">
                      <span className="mr-3 select-none text-slate-600">{i + 1}</span>
                      <span className={line.includes('//') || line.includes('#') ? 'text-[var(--accent-warm)]' : 'text-slate-100'}>
                        {line}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROFESSIONAL SUMMARY, 3D CUBE CLUSTER & 3D DOTTED GLOBE BENTO */}
        <section id="overview" className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="overview-heading">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">01 // PROFESSIONAL SUMMARY</p>
            <h2 id="overview-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
              About &amp; Engineering Impact
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Executive Summary + NH Internship */}
            <article className="bento-card rounded-2xl p-6 lg:col-span-7">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-2)]">EXECUTIVE SUMMARY</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">{PROFILE.summary}</p>

              <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[var(--bg-inset)] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <Terminal className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
                    <span>{EXPERIENCE.period}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-white">{EXPERIENCE.role}</h4>
                  <p className="text-xs text-[var(--accent-2)]">{EXPERIENCE.company}</p>
                  <p className="mt-2 text-xs text-slate-300">
                    +20% model predictive accuracy across benchmarks · Top 5% candidate assessment rank.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[var(--bg-inset)] p-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
                    <GraduationCap className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
                    <span>{EDUCATION[0].period}</span>
                  </div>
                  <h4 className="mt-2 text-sm font-bold text-white">{EDUCATION[0].degree}</h4>
                  <p className="text-xs text-slate-300">{EDUCATION[0].institution}</p>
                  <p className="mt-2 font-mono text-xs font-semibold text-[var(--accent-warm)]">{EDUCATION[0].score}</p>
                </div>
              </div>
            </article>

            {/* 3D Isometric Glossy Cube Cluster Bento */}
            <article className="bento-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div>
                <h3 className="text-xl font-bold text-white">Modular Backend &amp; Container Systems</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Decoupled microservices, multi-stage Docker builds, and automated JUnit quality gates.
                </p>
              </div>
              <WebGLErrorBoundary fallback={<div className="h-52 rounded-xl border border-white/10 bg-[var(--bg-inset)]" />}>
                <Suspense fallback={<div className="h-52 rounded-xl border border-white/10 bg-[var(--bg-inset)]" />}>
                  <CubeCluster3D paused={motionPaused} theme={theme} />
                </Suspense>
              </WebGLErrorBoundary>
              <div className="flex flex-wrap gap-2 font-mono text-[11px] text-slate-200">
                <span className="inline-flex items-center gap-1 rounded border border-[var(--card-border)] bg-[var(--bg-inset)] px-2.5 py-1">
                  <Layers className="h-3 w-3 text-[var(--accent-2)]" aria-hidden="true" /> Multi-Stage Docker
                </span>
                <span className="inline-flex items-center gap-1 rounded border border-[var(--card-border)] bg-[var(--bg-inset)] px-2.5 py-1">
                  <ShieldCheck className="h-3 w-3 text-[var(--accent-warm)]" aria-hidden="true" /> JWT &amp; RBAC
                </span>
              </div>
            </article>
          </div>

          {/* Second Row Bento: 3D Dotted Globe + Certifications */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            <article className="bento-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div>
                <h3 className="text-xl font-bold text-white">Cloud-Ready Delivery</h3>
                <p className="mt-1 text-xs text-slate-300">
                  AWS (EC2, S3), Kubernetes orchestration, Jenkins &amp; GitLab CI automation from Bengaluru, India.
                </p>
              </div>
              <WebGLErrorBoundary fallback={<div className="h-48 rounded-xl border border-white/10 bg-[var(--bg-inset)]" />}>
                <Suspense fallback={<div className="h-48 rounded-xl border border-white/10 bg-[var(--bg-inset)]" />}>
                  <DottedGlobe3D paused={motionPaused} theme={theme} />
                </Suspense>
              </WebGLErrorBoundary>
            </article>

            <article className="bento-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
              <div>
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-2)]">
                  <Award className="h-4 w-4 text-[var(--accent-warm)]" aria-hidden="true" />
                  <span>CERTIFICATIONS, HONORS &amp; ACADEMICS</span>
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-200">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title} className="flex items-start justify-between gap-4 border-b border-white/10 pb-2.5">
                      <span>{c.title}</span>
                      <span className="shrink-0 font-mono text-xs text-[var(--accent-2)]">{c.date}</span>
                    </li>
                  ))}
                  <li className="flex items-start justify-between gap-4 pb-1">
                    <span>{EDUCATION[1].degree} — {EDUCATION[1].institution} ({EDUCATION[1].score})</span>
                    <span className="shrink-0 font-mono text-xs text-[var(--accent-2)]">{EDUCATION[1].period}</span>
                  </li>
                </ul>
              </div>

              {/* 8-Tile Core Stack Matrix */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CORE_STACK_GRID.map((item) => (
                  <div key={item.name} className="rounded-lg border border-white/10 bg-[var(--bg-inset)] px-3 py-2">
                    <p className="text-xs font-semibold text-white">{item.name}</p>
                    <p className="font-mono text-[10px] text-[var(--accent-2)]">{item.role}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* 3. FUSED 3D HARDWARE ARCHITECTURE HUB */}
        <section id="architecture" className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="arch-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">02 // FUSED 3D SYSTEM HUB</p>
              <h2 id="arch-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
                Interactive 3D Circuit Board
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">Hover block to light cable · Click to jump</span>
          </div>

          <div className="bento-card overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-black/80 px-4 py-2.5 font-mono text-xs">
              <span className="flex items-center gap-2 text-[var(--accent-3)]">
                <Cpu className="h-4 w-4 text-[var(--accent-2)]" aria-hidden="true" />
                <span>SCB_PROCESSOR // CONNECTED SYSTEM NODES</span>
              </span>
              <span className="uppercase text-[var(--accent-2)]">VIEW: {activeNav}</span>
            </div>
            <div className="h-[360px] w-full sm:h-[430px]">
              {webglSupported ? (
                <WebGLErrorBoundary fallback={fallback3DCircuit}>
                  <Suspense fallback={fallback3DCircuit}>
                    <CircuitScene
                      activeSection={activeNav}
                      onSelectSection={scrollToSection}
                      reducedMotion={motionPaused}
                      compact={isMobile}
                      theme={theme}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                fallback3DCircuit
              )}
            </div>
          </div>
        </section>

        {/* 4. PROJECTS: 3D PERSPECTIVE CODING & DEVELOPMENT CARDS */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="projects-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">03 // CODE &amp; DEPLOYMENTS</p>
              <h2 id="projects-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
                Projects
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <GitBranch className="h-3.5 w-3.5 text-[var(--accent-2)]" aria-hidden="true" />
              <span>Click any project to inspect Problem, Features &amp; Code</span>
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article key={project.id} className="bento-card group flex flex-col rounded-2xl p-5">
                <div
                  className={`code-stage-3d mb-5 overflow-hidden rounded-xl border border-[var(--card-border)] p-4 ${
                    isBerserk
                      ? 'bg-gradient-to-br from-[#2a080c] via-[#090305] to-[#11080d]'
                      : 'bg-gradient-to-br from-[#120b34] via-[#060318] to-[#041826]'
                  }`}
                >
                  <div className="code-window-3d rounded-lg border border-white/15 bg-black/85 p-3.5">
                    <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      </div>
                      <span className="font-mono text-[10px] text-[var(--accent-2)]">{project.codeFile}</span>
                    </div>
                    <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-200">
                      {project.codeLines.map((line, idx) => (
                        <div key={idx} className="whitespace-nowrap">
                          <span className="mr-2 select-none text-slate-500">{idx + 1}</span>
                          <span className={idx % 2 === 1 ? 'text-[var(--accent-warm)]' : 'text-slate-100'}>{line}</span>
                        </div>
                      ))}
                    </pre>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--accent-2)]">{project.deviceTag}</span>
                  {project.isPlaceholder && (
                    <span className="rounded bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                      PLACEHOLDER
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-xl font-bold text-white">{project.name}</h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent-warm)]">{project.metric}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((t) => (
                    <li
                      key={t}
                      className="rounded border border-white/10 bg-[var(--bg-inset)] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="btn-accent mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Case Study</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* 5. SKILLS */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6" aria-labelledby="skills-heading">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">04 // TECH STACK</p>
            <h2 id="skills-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
              Skills
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <article key={group.title} className="bento-card rounded-2xl p-5">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-[var(--accent-2)]">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="keycap-cosmic rounded-lg px-3 py-1.5 font-mono text-xs font-medium text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 6. CONTACT */}
        <section id="contact" className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6" aria-labelledby="contact-heading">
          <div className="bento-card rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-2)]">05 // CONNECT</p>
              <h2 id="contact-heading" className="mt-1 text-3xl font-bold text-white">
                Contact
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                2026 BCA graduate in Bengaluru open to Software Development Engineer (Infrastructure / Backend), AI
                Engineering, Data Analytics, and Technical Support roles.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setEmailModalOpen(true)}
                className="flex min-h-[74px] flex-col justify-center rounded-xl border border-[var(--card-border-hover)] bg-[var(--bg-inset)] px-4 py-3 text-left hover:bg-white/5"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-[var(--accent-2)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>EMAIL</span>
                </span>
                <span className="mt-1 truncate text-sm font-medium text-white">{PROFILE.email}</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[74px] flex-col justify-center rounded-xl border border-white/15 bg-[var(--bg-inset)] px-4 py-3 hover:border-[var(--card-border-hover)]"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-[var(--accent-3)]">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GITHUB</span>
                </span>
                <span className="mt-1 truncate text-sm font-medium text-white">{PROFILE.githubHandle}</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[74px] flex-col justify-center rounded-xl border border-white/15 bg-[var(--bg-inset)] px-4 py-3 hover:border-[var(--card-border-hover)]"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-[var(--accent-warm)]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LINKEDIN</span>
                </span>
                <span className="mt-1 truncate text-sm font-medium text-white">{PROFILE.linkedinHandle}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[var(--bg-void)]/90 py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 font-mono text-xs text-slate-400 sm:px-6">
          <span>S CHARAN BABU // {PROFILE.location.toUpperCase()}</span>
          <span>REACT · THREE FIBER · TAILWIND · GSAP</span>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <EmailModal isOpen={emailModalOpen} onClose={() => setEmailModalOpen(false)} />
    </div>
  );
}
