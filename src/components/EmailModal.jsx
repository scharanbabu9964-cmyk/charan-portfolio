import React, { useEffect, useRef, useState } from 'react';
import { Copy, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function EmailModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [subject, setSubject] = useState('Software Development Engineer (Infrastructure) / Data Opportunity');
  const [body, setBody] = useState('');
  const [copyFeedback, setCopyFeedback] = useState('');

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (isOpen && !dlg.open) {
      setCopyFeedback('');
      dlg.showModal();
    } else if (!isOpen && dlg.open) {
      dlg.close();
    }
  }, [isOpen]);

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

  const encodedSubject = encodeURIComponent(subject || 'Opportunity for S Charan Babu');
  const encodedBody = encodeURIComponent(body || '');
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}&su=${encodedSubject}&body=${encodedBody}`;
  const outlookHref = `https://outlook.live.com/mail/0/deeplink/compose?to=${PROFILE.email}&subject=${encodedSubject}&body=${encodedBody}`;
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyFeedback(`Copied: ${PROFILE.email}`);
    } catch {
      setCopyFeedback(`Email: ${PROFILE.email}`);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="email-modal-title"
      className="hw-dialog w-[min(92vw,580px)] rounded-2xl border border-[var(--card-border-hover)] bg-[var(--bg-inset)] p-0 text-slate-100 shadow-2xl"
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[var(--card-border)] bg-[var(--bg-inset)]/95 px-6 py-4 backdrop-blur">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-2)]">DIRECT COMMS // EMAIL</p>
          <h1 id="email-modal-title" className="mt-1 text-xl font-bold text-white">
            Message S Charan Babu
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            autoFocus
            aria-label="Close email dialog"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-black/70 px-3 py-1.5 font-mono text-xs text-white hover:border-[var(--accent-2)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span>ESC</span>
          </button>
        </form>
      </div>

      <div className="space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--card-border)] bg-black/60 px-4 py-2.5">
          <div className="text-sm">
            <span className="mr-2 font-mono text-xs text-[var(--accent-2)]">TO:</span>
            <span className="font-medium">{PROFILE.email}</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded border border-[var(--card-border-hover)] px-2.5 py-1 font-mono text-xs text-[var(--accent-2)] hover:bg-white/5"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>COPY</span>
          </button>
        </div>
        {copyFeedback && (
          <p className="font-mono text-xs text-[var(--accent-warm)]" role="status" aria-live="polite">
            {copyFeedback}
          </p>
        )}

        <div className="space-y-3">
          <div>
            <label htmlFor="hw-email-subject" className="mb-1 block font-mono text-xs text-[var(--accent-2)]">
              SUBJECT
            </label>
            <input
              id="hw-email-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-[var(--card-border)] bg-black/65 px-3.5 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label htmlFor="hw-email-body" className="mb-1 block font-mono text-xs text-[var(--accent-2)]">
              MESSAGE
            </label>
            <textarea
              id="hw-email-body"
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Hi Charan, we would like to discuss an SDE, Infrastructure, or Data role..."
              className="w-full rounded-lg border border-[var(--card-border)] bg-black/65 px-3.5 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cosmic inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold text-white"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Open in Gmail Web</span>
          </a>
          <a
            href={outlookHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-black/70 px-4 py-2 text-sm font-medium text-white hover:border-[var(--accent-2)]"
          >
            <span>Outlook Web</span>
          </a>
          <a
            href={mailtoHref}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-black/70 px-4 py-2 text-sm font-medium text-white hover:border-[var(--accent-2)]"
          >
            <span>Mail App</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
