import React, { Component, Suspense, lazy, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Cpu,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Pause,
  Play,
  Terminal
} from 'lucide-react';
import {
  CIRCUIT_NODES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS
} from './data/portfolioData';
import StaticCircuitFallback from './components/StaticCircuitFallback';
import ProjectModal from './components/ProjectModal';
import EmailModal from './components/EmailModal';

gsap.registerPlugin(ScrollTrigger);

const CircuitScene = lazy(() => import('./components/CircuitScene'));

function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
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
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [motionPaused, setMotionPaused] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  // GSAP ScrollTrigger camera sync across sections
  useEffect(() => {
    const ctx = gsap.context(() => {
      const ids = ['hero', 'projects', 'skills', 'experience', 'education', 'contact'];
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 45%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id)
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const navigateToSection = (sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const fallbackView = (
    <StaticCircuitFallback activeSection={activeSection} onSelectSection={navigateToSection} />
  );

  return (
    <div className="pcb-dot-grid min-h-screen text-[#E8EDF5]">
      <a
        href="#hero-title"
        className="fixed -top-24 left-4 z-50 rounded bg-[#FFB020] px-4 py-2 font-mono text-xs font-bold text-[#0A0E17] focus:top-4"
      >
        Skip to main content
      </a>

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0A0E17]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#hero" onClick={() => setActiveSection('hero')} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[#FFB020]/60 bg-[#141B2A] font-mono text-xs font-bold text-[#FFB020]">
              SCB
            </span>
            <span className="font-display text-sm font-bold tracking-wide sm:text-base">
              S Charan Babu
            </span>
          </a>

          <nav aria-label="Primary circuit sections" className="hidden items-center gap-1.5 md:flex">
            {CIRCUIT_NODES.map((node) => {
              const active = activeSection === node.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => navigateToSection(node.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'border-[#FFB020] bg-[#FFB020]/15 text-[#FFB020]'
                      : 'border-slate-700/70 bg-[#141B2A]/80 text-slate-300 hover:border-[#2DD4BF]/60 hover:text-[#E8EDF5]'
                  }`}
                >
                  {node.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMotionPaused((prev) => !prev)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-700 bg-[#141B2A] px-2.5 py-1 font-mono text-xs text-[#2DD4BF] hover:border-[#2DD4BF]"
            >
              {motionPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{motionPaused ? 'PLAY 3D' : 'PAUSE 3D'}</span>
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[#FFB020] px-3 py-1.5 text-xs font-semibold text-[#0A0E17] hover:brightness-110"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Split / Responsive Layout: Sticky 3D Circuit Board + Scrollable Hardware Sections */}
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Left/Top Sticky 3D Isometric Circuit Board Canvas */}
        <aside className="mb-8 lg:sticky lg:top-24 lg:col-span-5 lg:mb-0 lg:h-[calc(100vh-7.5rem)]">
          <div className="hardware-card relative flex h-[340px] flex-col overflow-hidden rounded-xl sm:h-[400px] lg:h-full">
            <div className="flex items-center justify-between border-b border-slate-800 bg-[#0A0E17]/80 px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-xs text-[#2DD4BF]">
                <Cpu className="h-4 w-4 text-[#FFB020]" aria-hidden="true" />
                <span>DEVELOPER CIRCUIT BOARD</span>
              </span>
              <span className="font-mono text-[11px] uppercase text-[#FFB020]">
                NODE: {activeSection}
              </span>
            </div>

            <div className="relative flex-1">
              {webglSupported ? (
                <WebGLErrorBoundary fallback={fallbackView}>
                  <Suspense fallback={fallbackView}>
                    <CircuitScene
                      activeSection={activeSection}
                      onSelectSection={navigateToSection}
                      reducedMotion={motionPaused}
                      compact={isMobile}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              ) : (
                fallbackView
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#0A0E17]/85 px-4 py-2 font-mono text-[11px] text-slate-400">
              <span>Hover block to light cable · Click to jump</span>
              <span className="text-[#2DD4BF]">SCB // 60FPS TARGET</span>
            </div>
          </div>
        </aside>

        {/* Right/Main Content Stack */}
        <div className="space-y-16 lg:col-span-7">
          {/* 1. HERO */}
          <section id="hero" className="hardware-card rounded-xl p-6 sm:p-8" aria-labelledby="hero-title">
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded border border-[#FFB020]/40 bg-[#FFB020]/10 px-2.5 py-1 font-mono text-xs text-[#FFB020]">
                BCA GRADUATE 2026 // BENGALURU
              </span>
              <span className="rounded border border-[#2DD4BF]/40 bg-[#2DD4BF]/10 px-2.5 py-1 font-mono text-xs text-[#2DD4BF]">
                SOFTWARE &amp; DATA ANALYTICS
              </span>
            </div>

            <h1 id="hero-title" tabIndex={-1} className="text-4xl font-bold tracking-tight text-[#E8EDF5] sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-3 font-display text-xl font-semibold text-[#FFB020] sm:text-2xl">
              {PROFILE.headline}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.subheadline}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigateToSection('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#FFB020] px-5 py-2.5 text-sm font-semibold text-[#0A0E17] hover:brightness-110"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View projects</span>
              </button>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#2DD4BF]/50 bg-[#0A0E17] px-5 py-2.5 text-sm font-semibold text-[#E8EDF5] hover:border-[#2DD4BF] hover:text-[#2DD4BF]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>
          </section>

          {/* 2. PROJECTS */}
          <section id="projects" className="space-y-5" aria-labelledby="projects-heading">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs tracking-wider text-[#FFB020]">BLOCK 01 // HARDWARE DEVICES</p>
                <h2 id="projects-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
                  Projects
                </h2>
              </div>
              <span className="font-mono text-xs text-[#2DD4BF]">CLICK DEVICE TO INSPECT</span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="hardware-card group flex flex-col rounded-xl p-5 transition-transform duration-150 hover:-translate-y-0.5"
                >
                  {/* 3D Matte Device Miniature Header */}
                  <div className="mb-4 flex items-center justify-between rounded-lg border border-slate-700/70 bg-[#0A0E17] px-3 py-2.5 shadow-inner">
                    <span className="font-mono text-[11px] text-[#2DD4BF]">{project.deviceTag.split(' // ')[0]}</span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        project.isPlaceholder ? 'bg-[#FFB020]/70' : 'bg-[#2DD4BF]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-[#E8EDF5]">{project.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-slate-700 bg-[#0A0E17]/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#FFB020]/60 bg-[#FFB020]/10 px-4 py-2 text-xs font-semibold text-[#FFB020] hover:bg-[#FFB020] hover:text-[#0A0E17]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Inspect Device</span>
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* 3. SKILLS (Keycap-Style Matte Hardware Tiles) */}
          <section id="skills" className="space-y-5" aria-labelledby="skills-heading">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#2DD4BF]">BLOCK 02 // KEYCAP MATRIX</p>
              <h2 id="skills-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
                Skills
              </h2>
            </div>

            <div className="space-y-4">
              {SKILL_GROUPS.map((group) => (
                <article key={group.title} className="hardware-card rounded-xl p-5">
                  <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-[#FFB020]">
                    {group.title}
                  </h3>
                  <ul className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="keycap-tile inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 font-mono text-xs font-medium text-[#E8EDF5]"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            group.accent === 'amber' ? 'bg-[#FFB020]' : 'bg-[#2DD4BF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* 4. EXPERIENCE */}
          <section id="experience" className="space-y-5" aria-labelledby="experience-heading">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#2DD4BF]">BLOCK 03 // EXECUTION LOG</p>
              <h2 id="experience-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
                Experience
              </h2>
            </div>

            <article className="hardware-card rounded-xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-700/60 pb-4">
                <div>
                  <h3 className="text-xl font-bold text-[#E8EDF5]">{EXPERIENCE.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[#2DD4BF]">
                    {EXPERIENCE.company} · {EXPERIENCE.location}
                  </p>
                </div>
                <span className="rounded border border-[#FFB020]/50 bg-[#FFB020]/10 px-3 py-1 font-mono text-xs text-[#FFB020]">
                  {EXPERIENCE.period}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                {EXPERIENCE.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB020]" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </section>

          {/* 5. EDUCATION */}
          <section id="education" className="space-y-5" aria-labelledby="education-heading">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#FFB020]">BLOCK 04 // CREDENTIALS</p>
              <h2 id="education-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
                Education
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="hardware-card rounded-xl p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <GraduationCap className="h-5 w-5 text-[#FFB020]" aria-hidden="true" />
                    <span className="font-mono text-xs text-[#2DD4BF]">{edu.period}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#E8EDF5]">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-slate-300">{edu.institution}</p>
                  <p className="mt-3 font-mono text-xs font-semibold text-[#FFB020]">{edu.score}</p>
                </article>
              ))}
            </div>
          </section>

          {/* 6. CONTACT */}
          <section id="contact" className="space-y-5" aria-labelledby="contact-heading">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#2DD4BF]">BLOCK 05 // I/O INTERFACE</p>
              <h2 id="contact-heading" className="mt-1 text-2xl font-bold sm:text-3xl">
                Contact
              </h2>
            </div>

            <article className="hardware-card rounded-xl p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setEmailModalOpen(true)}
                  className="flex min-h-[72px] flex-col justify-center rounded-lg border border-[#FFB020]/50 bg-[#0A0E17] px-4 py-3 text-left hover:border-[#FFB020] hover:bg-[#FFB020]/10"
                >
                  <span className="flex items-center gap-2 font-mono text-xs text-[#FFB020]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>EMAIL</span>
                  </span>
                  <span className="mt-1 truncate text-sm font-medium text-[#E8EDF5]">
                    {PROFILE.email}
                  </span>
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[72px] flex-col justify-center rounded-lg border border-slate-700 bg-[#0A0E17] px-4 py-3 hover:border-[#2DD4BF]"
                >
                  <span className="flex items-center gap-2 font-mono text-xs text-[#2DD4BF]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GITHUB</span>
                  </span>
                  <span className="mt-1 truncate text-sm font-medium text-[#E8EDF5]">
                    {PROFILE.githubHandle}
                  </span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[72px] flex-col justify-center rounded-lg border border-slate-700 bg-[#0A0E17] px-4 py-3 hover:border-[#2DD4BF]"
                >
                  <span className="flex items-center gap-2 font-mono text-xs text-[#2DD4BF]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LINKEDIN</span>
                  </span>
                  <span className="mt-1 truncate text-sm font-medium text-[#E8EDF5]">
                    {PROFILE.linkedinHandle}
                  </span>
                </a>
              </div>
            </article>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#0A0E17] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 font-mono text-xs text-slate-400 sm:px-6">
          <span>S CHARAN BABU // DEVELOPER CIRCUIT BOARD</span>
          <span>REACT · THREE FIBER · GSAP · TAILWIND</span>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <EmailModal isOpen={emailModalOpen} onClose={() => setEmailModalOpen(false)} />
    </div>
  );
}
