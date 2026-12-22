import React, { useEffect, useRef } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (project && !dlg.open) {
      dlg.showModal();
    } else if (!project && dlg.open) {
      dlg.close();
    }
  }, [project]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const handleClose = () => {
      dlg.returnValue = '';
      onClose();
    };
    dlg.addEventListener('close', handleClose);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const outside = (e) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e) => {
        pressedOutside = outside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && outside(e)) dlg.close();
      };
      dlg.addEventListener('pointerdown', onDown);
      dlg.addEventListener('pointerup', onUp);
      return () => {
        dlg.removeEventListener('close', handleClose);
        dlg.removeEventListener('pointerdown', onDown);
        dlg.removeEventListener('pointerup', onUp);
      };
    }

    return () => dlg.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      className="hw-dialog w-[min(92vw,760px)] rounded-xl border border-[#FF2A2A]/50 bg-[#0d0d12] p-0 text-[#F4F4F6] shadow-2xl"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0d0d12]/95 px-6 py-4 backdrop-blur">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#FF3B30]">{project.deviceTag}</p>
              <h1 id="project-modal-title" className="font-condensed mt-1 text-3xl font-extrabold uppercase tracking-wide text-white">
                {project.name}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project details"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-black px-3.5 py-1.5 font-mono text-xs text-white hover:border-[#FF2A2A] hover:text-[#FF2A2A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>ESC</span>
              </button>
            </form>
          </div>

          <div className="space-y-5 p-6">
            {project.isPlaceholder && (
              <p className="rounded-lg border border-[#FF2A2A]/40 bg-[#FF2A2A]/10 px-4 py-2.5 text-sm text-[#FF8A80]">
                Placeholder entry: MediTriage-AI details and links are marked clearly for you to fill in with verified project facts.
              </p>
            )}

            <section className="rounded-lg border border-white/10 bg-[#050507] p-4">
              <h2 className="font-mono text-xs tracking-wider text-[#FF3B30]">01 // PROBLEM</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
            </section>

            <section className="rounded-lg border border-white/10 bg-[#050507] p-4">
              <h2 className="font-mono text-xs tracking-wider text-[#FF3B30]">02 // KEY FEATURES &amp; ARCHITECTURE</h2>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-mono text-[#FF3B30]" aria-hidden="true">&gt;</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-lg border border-white/10 bg-[#050507] p-4">
              <h2 className="font-mono text-xs tracking-wider text-[#FF3B30]">03 // TECH STACK</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-white/15 bg-[#121218] px-2.5 py-1 font-mono text-xs text-white"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#FF2A2A] px-5 py-2 text-sm font-semibold text-white hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <span className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-dashed border-white/25 bg-black px-4 py-2 font-mono text-xs text-slate-400">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{project.demoLabel}</span>
                </span>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2 text-sm font-semibold text-white hover:border-[#FF2A2A]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>{project.githubLabel}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
