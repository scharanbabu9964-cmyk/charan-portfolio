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

    // Safari fallback for closedby="any"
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
      className="hw-dialog w-[min(92vw,760px)] rounded-xl border border-[#FFB020]/50 bg-[#141B2A] p-0 text-[#E8EDF5] shadow-2xl"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-700/60 bg-[#141B2A]/95 px-6 py-4 backdrop-blur">
            <div>
              <p className="font-mono text-xs tracking-wider text-[#2DD4BF]">{project.deviceTag}</p>
              <h1 id="project-modal-title" className="mt-1 text-2xl font-bold text-[#E8EDF5]">
                {project.name}
              </h1>
            </div>
            <form method="dialog">
              <button
                type="submit"
                autoFocus
                aria-label="Close project details"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-600 bg-[#0A0E17] px-3 py-1.5 font-mono text-xs text-[#E8EDF5] hover:border-[#FFB020] hover:text-[#FFB020]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>ESC</span>
              </button>
            </form>
          </div>

          <div className="space-y-5 p-6">
            {project.isPlaceholder && (
              <p className="rounded-lg border border-[#FFB020]/40 bg-[#FFB020]/10 px-4 py-2.5 text-sm text-[#FFB020]">
                Placeholder entry: MediTriage-AI details and links are marked clearly for you to fill in with verified project facts.
              </p>
            )}

            <section className="rounded-lg border border-slate-700/60 bg-[#0A0E17]/70 p-4">
              <h2 className="font-mono text-xs tracking-wider text-[#FFB020]">01 // PROBLEM</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.problem}</p>
            </section>

            <section className="rounded-lg border border-slate-700/60 bg-[#0A0E17]/70 p-4">
              <h2 className="font-mono text-xs tracking-wider text-[#2DD4BF]">02 // FEATURES</h2>
              <ul className="mt-2 space-y-2 text-sm text-slate-300">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="font-mono text-[#2DD4BF]" aria-hidden="true">&gt;</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-lg border border-slate-700/60 bg-[#0A0E17]/70 p-4">
              <h2 className="font-mono text-xs tracking-wider text-[#FFB020]">03 // TECH STACK</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded border border-slate-600/70 bg-[#141B2A] px-2.5 py-1 font-mono text-xs text-[#E8EDF5]"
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
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#FFB020] px-4 py-2 text-sm font-semibold text-[#0A0E17] hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              ) : (
                <span className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-dashed border-slate-600 bg-[#0A0E17] px-4 py-2 font-mono text-xs text-slate-400">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{project.demoLabel}</span>
                </span>
              )}

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#2DD4BF]/50 bg-[#141B2A] px-4 py-2 text-sm font-semibold text-[#2DD4BF] hover:bg-[#2DD4BF]/10"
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
