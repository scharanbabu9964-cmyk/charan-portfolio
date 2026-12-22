import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Pause,
  Play,
  Sparkles,
  Terminal
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CONSTELLATION_TILES,
  EDUCATION,
  EXPERIENCE,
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
  { id: 'about', label: 'About me' },
  { id: 'skills', label: 'Skills' },
  { id: 'hub', label: '3D Hub' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

export default function App() {
  const [activeNav, setActiveNav] = useState('about');
  const [selectedProject, setSelectedProject] = useState(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [motionPaused, setMotionPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    const onResize = () => setIsMobile(window.innerWidth < 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ['about', 'skills', 'hub', 'projects', 'contact'].forEach((id) => {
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
    const targetId = id === 'experience' || id === 'education' ? 'about' : id;
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
  };

  const handleConstellationMove = (e) => {
    if (motionPaused) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 14 });
  };

  const fallback3D = (
    <StaticCircuitFallback activeSection={activeNav} onSelectSection={scrollToSection} />
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#030014] text-slate-100">
      <StarfieldBlackHoleCanvas paused={motionPaused} />

      {/* Cosmic Black-Hole Horizon Glow (Inspired by Uploaded Space Portfolio) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[540px] overflow-hidden">
        <div
          className="mx-auto -mt-56 h-[440px] w-[min(920px,130vw)] rounded-full opacity-80 blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.85) 0%, rgba(168,85,247,0.75) 26%, rgba(112,66,248,0.45) 48%, rgba(0,216,255,0.18) 66%, transparent 76%)'
          }}
        />
        <div className="mx-auto -mt-44 h-44 w-56 rounded-full bg-[#030014] shadow-[0_0_90px_30px_rgba(168,85,247,0.55)]" />
      </div>

      <a
        href="#hero-title"
        className="fixed -top-24 left-4 z-50 rounded-lg bg-[#00d8ff] px-4 py-2 font-mono text-xs font-bold text-[#030014] focus:top-4"
      >
        Skip to main content
      </a>

      {/* Glass Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#7042f8]/20 bg-[#030014]/65 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#a855f7]/50 bg-[#120c2c] font-mono text-xs font-bold text-[#00d8ff] shadow-[0_0_14px_rgba(112,66,248,0.5)]">
              SCB
            </span>
            <span className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
              S Charan Babu
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-1 rounded-full border border-[#7042f8]/35 bg-[#0a0624]/80 px-2 py-1 backdrop-blur-md"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors sm:px-4 ${
                    active
                      ? 'bg-[#7042f8]/35 text-white shadow-[0_0_12px_rgba(112,66,248,0.45)]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMotionPaused((p) => !p)}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#7042f8]/35 bg-[#0d0826] px-2.5 py-1 font-mono text-[11px] text-[#00d8ff] hover:border-[#00d8ff]"
            >
              {motionPaused ? <Play className="h-3 w-3" aria-hidden="true" /> : <Pause className="h-3 w-3" aria-hidden="true" />}
              <span>{motionPaused ? 'PLAY FX' : 'PAUSE FX'}</span>
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0d0826] text-slate-200 hover:border-[#00d8ff] sm:inline-flex"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0d0826] text-slate-200 hover:border-[#00d8ff] sm:inline-flex"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* 1. HERO (Space Black-Hole + Gradient Headline + 3D Floating Tech Constellation) */}
        <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16" aria-labelledby="hero-title">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7042f8]/45 bg-[#120b2e]/80 px-3.5 py-1.5 text-xs font-medium text-purple-200 shadow-[0_0_20px_rgba(112,66,248,0.25)]">
                <Sparkles className="h-3.5 w-3.5 text-[#00d8ff]" aria-hidden="true" />
                <span>BCA Graduate (2026) · Infrastructure, AI &amp; Data Portfolio</span>
              </div>

              <h1
                id="hero-title"
                tabIndex={-1}
                className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl"
              >
                Providing <span className="gradient-text">the best</span> engineering experience.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                I&apos;m <strong className="text-white">{PROFILE.name}</strong>, a BCA graduate (8.22 CGPA) in
                Bengaluru building full-stack platforms, automated CI/CD pipelines, and AI/ML data workflows. Check out
                my verified deployments, 3D system architecture hub, and skills.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  className="btn-cosmic inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Projects</span>
                </button>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#7042f8]/45 bg-[#0e0926]/80 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#00d8ff]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={() => setEmailModalOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/20 bg-[#0e0926]/60 px-5 py-2.5 text-sm font-semibold text-white hover:border-[#00d8ff]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email Me</span>
                </button>
              </div>
            </div>

            {/* Right Hero: 3D-Tilting Orbital Tech Constellation (Matches Space Portfolio Image) */}
            <div className="lg:col-span-5">
              <div
                onPointerMove={handleConstellationMove}
                onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
                className="cosmic-glass relative overflow-hidden rounded-2xl p-6"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle at center, rgba(112,66,248,0.45) 0, transparent 62%), linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 34px 34px, 34px 34px'
                  }}
                />
                <div className="relative z-10 mb-4 flex items-center justify-between font-mono text-[11px] text-slate-300">
                  <span className="text-[#00d8ff]">STACK CONSTELLATION</span>
                  <span>8.22 CGPA · TOP 5%</span>
                </div>

                <div
                  style={{
                    transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transition: 'transform 160ms ease-out'
                  }}
                  className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-2"
                >
                  {CONSTELLATION_TILES.map((tile) => (
                    <div
                      key={tile.name}
                      className="keycap-cosmic flex items-center justify-between rounded-xl px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-white">{tile.name}</span>
                      <span
                        className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                        style={{ color: tile.accent, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      >
                        {tile.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PROFESSIONAL SUMMARY, EXPERIENCE & EDUCATION */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="about-heading">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#00d8ff]">01 // PROFESSIONAL SUMMARY</p>
            <h2 id="about-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
              About Me
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <article className="cosmic-glass rounded-2xl p-6 lg:col-span-7">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#a855f7]">EXECUTIVE PROFILE</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">{PROFILE.summary}</p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="text-base font-bold text-white">{EXPERIENCE.role}</h4>
                    <p className="text-xs font-medium text-[#00d8ff]">
                      {EXPERIENCE.company} · {EXPERIENCE.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#7042f8]/45 bg-[#7042f8]/15 px-3 py-1 font-mono text-xs text-purple-200">
                    {EXPERIENCE.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {EXPERIENCE.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[#00d8ff]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="space-y-5 lg:col-span-5">
              <article className="cosmic-glass rounded-2xl p-6">
                <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00d8ff]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>EDUCATION</span>
                </h3>
                <div className="space-y-4">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="rounded-xl border border-white/10 bg-[#030014]/65 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-white">{edu.degree}</span>
                        <span className="font-mono text-xs text-[#00d8ff]">{edu.period}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-300">{edu.institution}</p>
                      <p className="mt-2 font-mono text-xs font-semibold text-purple-300">{edu.score}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="cosmic-glass rounded-2xl p-6">
                <h3 className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#a855f7]">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>CERTIFICATIONS &amp; HONORS</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title} className="flex items-start justify-between gap-3 border-b border-white/10 pb-2 last:border-b-0 last:pb-0">
                      <span>{c.title}</span>
                      <span className="shrink-0 font-mono text-[#00d8ff]">{c.date}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 3. INTERACTIVE 3D HARDWARE ARCHITECTURE HUB (Matches Image 1: Isometric 3D Hub) */}
        <section id="hub" className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="hub-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#a855f7]">02 // INTERACTIVE 3D ARCHITECTURE</p>
              <h2 id="hub-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
                Developer System Hub
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-400">
              Hover a 3D node to light its cable · Click to jump to section
            </p>
          </div>

          <div className="cosmic-glass overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#030014]/70 px-4 py-2.5 font-mono text-xs">
              <span className="flex items-center gap-2 text-[#00d8ff]">
                <Cpu className="h-4 w-4 text-[#a855f7]" aria-hidden="true" />
                <span>SCB_CORE // 3D ISOMETRIC CIRCUIT</span>
              </span>
              <span className="uppercase text-purple-300">ACTIVE: {activeNav}</span>
            </div>
            <div className="h-[360px] w-full sm:h-[440px]">
              {webglSupported ? (
                <WebGLErrorBoundary fallback={fallback3D}>
                  <Suspense fallback={fallback3D}>
                    <CircuitScene
                      activeSection={activeNav}
                      onSelectSection={scrollToSection}
                      reducedMotion={motionPaused}
                      compact={isMobile}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                fallback3D
              )}
            </div>
          </div>
        </section>

        {/* 4. PROJECTS WITH 3D-EFFECT DEVELOPER / CODING VISUALS */}
        <section id="projects" className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="projects-heading">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#00d8ff]">03 // DEPLOYED SYSTEMS</p>
              <h2 id="projects-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
                Projects
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-400">3D CODING PREVIEWS · CLICK TO INSPECT</span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article key={project.id} className="cosmic-glass group flex flex-col rounded-2xl p-5">
                {/* 3D-Effect Developer Coding Window Visual */}
                <div className="code-stage-3d mb-5 overflow-hidden rounded-xl border border-[#7042f8]/30 bg-gradient-to-br from-[#0e092b] via-[#060318] to-[#041824] p-4">
                  <div className="code-window-3d rounded-lg border border-white/15 bg-[#09061a]/95 p-3.5">
                    <div className="mb-2.5 flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      </div>
                      <span className="font-mono text-[10px] text-[#00d8ff]">{project.codeFile}</span>
                    </div>
                    <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-purple-200">
                      {project.codeLines.map((line, idx) => (
                        <div key={idx} className="whitespace-nowrap">
                          <span className="mr-2 select-none text-slate-500">{idx + 1}</span>
                          <span className={idx % 2 === 1 ? 'text-[#2dd4bf]' : 'text-slate-100'}>{line}</span>
                        </div>
                      ))}
                    </pre>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[#00d8ff]">{project.deviceTag}</span>
                  {project.isPlaceholder && (
                    <span className="rounded bg-amber-400/15 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                      PLACEHOLDER
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-xl font-bold text-white">{project.name}</h3>
                <p className="mt-1 font-mono text-xs text-purple-300">{project.metric}</p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 5).map((t) => (
                    <li
                      key={t}
                      className="rounded border border-white/10 bg-[#030014] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="btn-cosmic mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Case Study</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* 5. SKILLS (3D Keycap Hardware Tiles) */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-14 sm:px-6" aria-labelledby="skills-heading">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#a855f7]">04 // TECH STACK</p>
            <h2 id="skills-heading" className="mt-1 text-3xl font-bold text-white sm:text-4xl">
              Skills
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <article key={group.title} className="cosmic-glass rounded-2xl p-5">
                <h3 className="mb-4 font-mono text-xs uppercase tracking-wider text-[#00d8ff]">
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
          <div className="cosmic-glass rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#00d8ff]">05 // CONNECT</p>
              <h2 id="contact-heading" className="mt-1 text-3xl font-bold text-white">
                Contact
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                2026 BCA graduate in Bengaluru open to Software Development Engineer (Infrastructure / Backend), AI
                Engineering, Data Analytics, and Technical Support opportunities.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setEmailModalOpen(true)}
                className="flex min-h-[74px] flex-col justify-center rounded-xl border border-[#7042f8]/45 bg-[#030014]/80 px-4 py-3 text-left hover:border-[#00d8ff]"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-[#00d8ff]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>EMAIL</span>
                </span>
                <span className="mt-1 truncate text-sm font-medium text-white">{PROFILE.email}</span>
              </button>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[74px] flex-col justify-center rounded-xl border border-white/15 bg-[#030014]/80 px-4 py-3 hover:border-[#00d8ff]"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-[#a855f7]">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GITHUB</span>
                </span>
                <span className="mt-1 truncate text-sm font-medium text-white">{PROFILE.githubHandle}</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[74px] flex-col justify-center rounded-xl border border-white/15 bg-[#030014]/80 px-4 py-3 hover:border-[#00d8ff]"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-[#2dd4bf]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LINKEDIN</span>
                </span>
                <span className="mt-1 truncate text-sm font-medium text-white">{PROFILE.linkedinHandle}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#030014]/90 py-6">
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
