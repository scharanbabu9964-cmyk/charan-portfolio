import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Cpu,
  Download,
  Github,
  Linkedin,
  Mail,
  Pause,
  Play,
  X
} from 'lucide-react';
import {
  MARQUEE_ITEMS,
  MILESTONES,
  PROFILE,
  PROJECTS,
  TOOLKIT_CARDS
} from './data/portfolioData';
import CursorSwarmCanvas from './components/CursorSwarmCanvas';
import CursorSphere3D from './components/CursorSphere3D';
import ProjectModal from './components/ProjectModal';
import EmailModal from './components/EmailModal';
import StaticCircuitFallback from './components/StaticCircuitFallback';

gsap.registerPlugin(ScrollTrigger);

const CircuitScene = lazy(() => import('./components/CircuitScene'));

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

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' }
];

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [circuitOpen, setCircuitOpen] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [motionPaused, setMotionPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  useEffect(() => {
    document.body.classList.toggle('fx-paused', motionPaused);
  }, [motionPaused]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      NAV_ITEMS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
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
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="crimson-vignette min-h-screen overflow-x-clip bg-[#050507] text-[#F4F4F6]">
      <a
        href="#hero-title"
        className="fixed -top-24 left-4 z-50 rounded-full bg-[#FF2A2A] px-4 py-2 font-mono text-xs font-bold text-white focus:top-4"
      >
        Skip to main content
      </a>

      {/* Floating Top Pill Navbar (Matches Video Reference) */}
      <header className="sticky top-0 z-40 px-3 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <a
            href="#home"
            onClick={() => setActiveNav('home')}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF2A2A]" aria-hidden="true" />
            <span className="font-mono text-xs font-bold tracking-wider text-white">SCB</span>
          </a>

          <nav
            aria-label="Primary sections"
            className="flex items-center gap-0.5 rounded-full border border-white/15 bg-black/80 p-1 backdrop-blur-md sm:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors sm:px-4 sm:text-xs ${
                    active ? 'bg-white text-black font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCircuitOpen(true)}
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md hover:border-[#FF2A2A] sm:inline-flex"
            >
              <Cpu className="h-3.5 w-3.5 text-[#FF2A2A]" aria-hidden="true" />
              <span>3D BOARD</span>
            </button>

            <button
              type="button"
              onClick={() => setMotionPaused((p) => !p)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-white/15 bg-black/75 px-3 py-1.5 font-mono text-[11px] text-slate-200 backdrop-blur-md hover:border-[#FF2A2A]"
            >
              {motionPaused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
              <span>{motionPaused ? 'PLAY FX' : 'PAUSE FX'}</span>
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full bg-[#FF2A2A] px-3.5 py-1.5 text-xs font-semibold text-white hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO: WIREFRAME BENTO + MULTIPLAYER CURSOR SWARM + MARQUEE */}
        <section id="home" className="relative overflow-hidden pb-8 pt-8 sm:pt-10" aria-labelledby="hero-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#08080c]/90 p-4 sm:p-6">
              {/* Giant Background Display Watermark */}
              <div
                aria-hidden="true"
                className="font-condensed pointer-events-none select-none text-center text-[18vw] font-extrabold uppercase italic leading-[0.82] tracking-tight text-white/[0.04] sm:text-[138px]"
              >
                <span className="text-[#FF2A2A]/40">P</span>ORTFOLIO
              </div>

              {/* Figma Wireframe Bento Grid Overlaid with Live Multiplayer Cursors */}
              <div className="relative -mt-8 grid gap-3 sm:-mt-14 md:grid-cols-12">
                <div className="wireframe-box relative rounded-lg p-5 md:col-span-7">
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>FRAME_01 // IDENTITY</span>
                    <span className="text-[#FF2A2A]">2026 BCA GRAD</span>
                  </div>
                  <h1
                    id="hero-title"
                    tabIndex={-1}
                    className="font-condensed text-5xl font-extrabold uppercase tracking-tight text-white sm:text-7xl"
                  >
                    {PROFILE.name}
                  </h1>
                  <p className="mt-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#FF3B30] sm:text-sm">
                    {PROFILE.focus}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    I build full-stack, AI-powered, and pipeline-gated systems—from{' '}
                    <span className="font-semibold text-[#FF3B30]">85%+ JUnit CI/CD gates</span> and{' '}
                    <span className="font-semibold text-[#FF3B30]">sub-150ms Dockerized APIs</span> to{' '}
                    <span className="font-semibold text-[#FF3B30]">+20% ML accuracy pipelines</span>.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => scrollToSection('work')}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF2A2A] px-5 py-2 text-xs font-semibold text-white hover:brightness-110"
                    >
                      <span>View Shipped Work</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <a
                      href={PROFILE.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2 text-xs font-semibold text-white hover:border-[#FF2A2A]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Download Resume</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setEmailModalOpen(true)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/25 bg-black/60 px-5 py-2 text-xs font-semibold text-white hover:border-[#FF2A2A]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>

                {/* Right Wireframe Telemetry & Live Multiplayer Cursor Swarm Box */}
                <div className="wireframe-box relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-lg p-5 md:col-span-5">
                  <div className="relative z-10 flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>FRAME_02 // LIVE SWARM</span>
                    <span className="text-[#2DD4BF]">INTERACTIVE</span>
                  </div>
                  <div className="relative my-3 h-44 w-full overflow-hidden rounded border border-white/10 bg-black/45">
                    <CursorSwarmCanvas paused={motionPaused} />
                  </div>
                  <div className="relative z-10 grid grid-cols-2 gap-2.5">
                    <div className="rounded border border-white/10 bg-black/60 px-3 py-2">
                      <p className="font-mono text-[10px] text-slate-400">DEGREE</p>
                      <p className="mt-0.5 font-display text-xs font-bold text-white sm:text-sm">BCA 8.22 CGPA</p>
                    </div>
                    <div className="rounded border border-white/10 bg-black/60 px-3 py-2">
                      <p className="font-mono text-[10px] text-slate-400">INTERN RANK</p>
                      <p className="mt-0.5 font-display text-xs font-bold text-[#FF3B30] sm:text-sm">TOP 5% · +20%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Tech Marquee Strip (Matches Video Frame 1) */}
          <div className="mt-6 overflow-hidden border-y border-white/15 bg-black/80 py-3">
            <div className="marquee-track font-condensed text-base font-extrabold uppercase tracking-widest text-white">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-4">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#FF2A2A]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. ABOUT / BACKGROUND & PHILOSOPHY (Matches Video Frame 2) */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="about-heading">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF3B30]">01 // ABOUT</p>
              <h2 id="about-heading" className="font-display mt-2 text-3xl font-bold text-white">
                Background &amp; Philosophy
              </h2>
              <dl className="mt-6 space-y-3 border-t border-white/10 pt-4 text-xs">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="font-mono text-slate-400">BASED IN</dt>
                  <dd className="text-right font-medium text-white">{PROFILE.location}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="font-mono text-slate-400">EDUCATION</dt>
                  <dd className="text-right font-medium text-white">BCA · 8.22 CGPA</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-2">
                  <dt className="font-mono text-slate-400">LANGUAGES</dt>
                  <dd className="text-right font-medium text-white">{PROFILE.languages}</dd>
                </div>
                <div className="flex justify-between gap-4 pb-1">
                  <dt className="font-mono text-slate-400">TARGET</dt>
                  <dd className="text-right font-medium text-[#FF3B30]">Infra · AI · Data · Support</dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-8">
              <p className="font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
                I build backend services, AI data pipelines, and automated CI/CD systems designed to survive{' '}
                <span className="font-bold text-[#FF3B30]">strict 85%+ quality gates</span>,{' '}
                <span className="font-bold text-[#FF3B30]">100+ concurrent requests</span>, and{' '}
                <span className="font-bold text-[#FF3B30]">sub-150ms API latency</span>. From data preprocessing to
                multi-stage Docker containers, I focus on reliability that makes production feel effortless.
              </p>
            </div>
          </div>
        </section>

        {/* 3. WORK / SHIPPED. (Matches Video Frame 3) */}
        <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="work-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2
              id="work-heading"
              className="font-condensed text-6xl font-extrabold uppercase italic leading-none tracking-tight text-[#FF2A2A] sm:text-7xl"
            >
              SHIPPED.
            </h2>
            <p className="max-w-sm text-right text-xs text-slate-400">
              Production &amp; academic deployments—click any row to open problem, architecture, and verified results.
            </p>
          </div>

          <div className="divide-y divide-white/15 border-y border-white/15">
            {PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group grid w-full items-center gap-4 px-2 py-6 text-left transition-colors hover:bg-white/[0.03] sm:grid-cols-12"
              >
                <div className="sm:col-span-4">
                  <span className="font-condensed block text-3xl font-extrabold uppercase italic tracking-wide text-white group-hover:text-[#FF2A2A] sm:text-4xl">
                    {project.name}
                  </span>
                  {project.isPlaceholder && (
                    <span className="font-mono text-[10px] text-[#FF8A80]">[PLACEHOLDER ENTRY]</span>
                  )}
                </div>

                <div className="sm:col-span-6">
                  <p className="text-sm text-slate-300">{project.summary}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-white/15 bg-black px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2 sm:col-span-2 sm:flex-col sm:items-end">
                  <span className="font-condensed text-3xl font-extrabold text-white">{project.metric}</span>
                  <span className="font-mono text-[11px] text-slate-400">{project.metricLabel}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. IMPACT STAT + EXPERIENCE / CREDENTIAL TIMELINE (Matches Video Frame 4) */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="impact-heading">
          <div className="grid items-start gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#FF3B30]">03 // IMPACT &amp; TIMELINE</p>
              <div className="font-condensed mt-2 text-7xl font-extrabold italic leading-none text-[#FF2A2A] sm:text-8xl">
                +20%
              </div>
              <p className="mt-3 max-w-xs text-sm text-slate-300">
                Predictive model accuracy improvement achieved during AI Engineering internship at NH Networkers Home,
                ranking in the <strong className="text-white">top 5%</strong> of engineering assessments.
              </p>
            </div>

            <div className="divide-y divide-white/15 border-t border-white/15 md:col-span-7">
              <h2 id="impact-heading" className="sr-only">
                Experience and Education Timeline
              </h2>
              {MILESTONES.map((m) => (
                <div key={m.title} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <h3 className="text-base font-semibold text-white">{m.title}</h3>
                    <p className="mt-0.5 text-xs text-slate-400">{m.subtitle}</p>
                  </div>
                  <span className="font-condensed shrink-0 text-xl font-bold italic text-[#FF2A2A]">{m.date}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. THE TOOLKIT. (Matches Video Frame 5) */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6" aria-labelledby="skills-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-slate-400">04 // CAPABILITIES</p>
              <h2
                id="skills-heading"
                className="font-condensed mt-1 text-6xl font-extrabold uppercase italic leading-none tracking-tight text-[#FF2A2A] sm:text-7xl"
              >
                THE TOOLKIT.
              </h2>
            </div>
            <p className="max-w-xs text-xs text-slate-400">
              Verified backend, infrastructure, and AI/ML stack across production-style builds.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {TOOLKIT_CARDS.map((card) => (
              <article
                key={card.index}
                className="wireframe-box flex flex-col justify-between rounded-xl border border-white/15 p-6 shadow-[0_0_24px_rgba(255,42,42,0.06)]"
              >
                <div>
                  <span className="font-mono text-xs text-[#FF3B30]">{card.index}</span>
                  <h3 className="mt-2 text-lg font-bold text-white">{card.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{card.description}</p>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {card.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded border border-white/15 bg-black/70 px-2.5 py-1 font-mono text-[11px] text-white"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 6. CLOSING CTA + 3D CURSOR SPHERE (Matches Video Frame 6) */}
        <section id="contact" className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6" aria-labelledby="contact-heading">
          <div className="grid items-center gap-8 rounded-2xl border border-white/15 bg-[#08080c]/90 p-6 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-400">05 // CONTACT</p>
              <h2
                id="contact-heading"
                className="font-condensed mt-2 text-6xl font-extrabold uppercase italic leading-[0.88] tracking-tight sm:text-7xl"
              >
                <span className="block text-white">LET&apos;S BUILD</span>
                <span className="block text-[#FF2A2A]">SOMETHING BOLD.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm text-slate-300">
                2026 BCA Graduate open to Infrastructure, Software Engineering, AI Engineering, Data Analytics, and
                Technical Support roles in Bengaluru or remote.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setEmailModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FF2A2A] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-black px-4 py-2.5 text-sm font-medium text-white hover:border-[#FF2A2A]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-black px-4 py-2.5 text-sm font-medium text-white hover:border-[#FF2A2A]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-black px-4 py-2.5 text-sm font-medium text-white hover:border-[#FF2A2A]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-6">
              <CursorSphere3D paused={motionPaused} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#050507] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 font-mono text-xs text-slate-400 sm:px-6">
          <span>S CHARAN BABU // {PROFILE.email}</span>
          <button
            type="button"
            onClick={() => setCircuitOpen(true)}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-[#FF2A2A]"
          >
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open 3D Circuit Board View</span>
          </button>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <EmailModal isOpen={emailModalOpen} onClose={() => setEmailModalOpen(false)} />

      {/* Optional Interactive 3D SCB Circuit Board Overlay */}
      {circuitOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="3D Developer Circuit Board"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div className="relative flex h-[82vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#FF2A2A]/50 bg-[#0A0E17]">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono text-xs text-[#2DD4BF]">INTERACTIVE 3D SCB CIRCUIT BOARD</span>
              <button
                type="button"
                onClick={() => setCircuitOpen(false)}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 font-mono text-xs text-white hover:border-[#FF2A2A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>CLOSE</span>
              </button>
            </div>
            <div className="flex-1">
              {webglSupported ? (
                <WebGLErrorBoundary
                  fallback={
                    <StaticCircuitFallback
                      activeSection="projects"
                      onSelectSection={(id) => {
                        setCircuitOpen(false);
                        scrollToSection(id === 'projects' ? 'work' : id);
                      }}
                    />
                  }
                >
                  <Suspense fallback={<div className="p-8 font-mono text-xs text-slate-400">Loading 3D scene...</div>}>
                    <CircuitScene
                      activeSection="hero"
                      onSelectSection={(id) => {
                        setCircuitOpen(false);
                        scrollToSection(id === 'projects' ? 'work' : id);
                      }}
                      reducedMotion={motionPaused}
                      compact={false}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                <StaticCircuitFallback
                  activeSection="projects"
                  onSelectSection={(id) => {
                    setCircuitOpen(false);
                    scrollToSection(id === 'projects' ? 'work' : id);
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
