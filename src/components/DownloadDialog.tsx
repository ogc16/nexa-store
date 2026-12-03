import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, ChevronRight, Copy, Check, Download, X } from 'lucide-react';
import type { AppRecord, Build } from '../data/apps';
import { AppIcon } from './AppIcon';

type DownloadDialogProps = {
  app: AppRecord;
  open: boolean;
  onClose: () => void;
};

export function DownloadDialog({ app, open, onClose }: DownloadDialogProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="modal-backdrop fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6 animate-fade"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-title"
        className="max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-t-2xl border border-line bg-elevated shadow-pop sm:rounded-2xl animate-scale-in"
      >
        <div className="sticky top-0 z-10 flex items-start gap-4 border-b border-line bg-elevated/95 px-5 py-4 backdrop-blur-md sm:px-6">
          <AppIcon name={app.icon} className="h-12 w-12 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="eyebrow">Download</p>
            <h2 id="download-title" className="truncate text-[19px] font-semibold tracking-[-0.02em]">
              {app.name}
            </h2>
            <p className="truncate text-[12.5px] text-muted">
              Version {app.version} · {app.platform} x64 · Free
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="btn btn-quiet -mr-1 -mt-1 h-9 w-9 shrink-0 p-0"
            aria-label="Close download dialog"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5 sm:px-6">
          <p className="text-[13px] leading-relaxed text-muted">
            Choose the build that fits. Both contain the same version of {app.name} and run offline.
          </p>

          {app.builds?.map((build) => <BuildRow key={build.id} build={build} />)}

          {app.reportUrl && (
            <a
              href={app.reportUrl}
              className="flex items-center justify-between rounded-lg border border-line bg-surface px-4 py-3 text-[13px] font-medium transition-colors hover:bg-surface-2"
            >
              <span>Read the design and code report (PDF)</span>
              <ChevronRight size={16} className="text-muted" />
            </a>
          )}

          <div className="rounded-lg border border-line bg-surface px-4 py-3 text-[12px] leading-relaxed text-muted">
            <p className="font-medium text-ink">Windows SmartScreen</p>
            <p className="mt-1">
              The build is not code signed, so Windows may show “Unknown publisher” on first launch.
              Choose <span className="font-medium text-ink">More info</span> then{' '}
              <span className="font-medium text-ink">Run anyway</span>.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 text-[12px] text-muted sm:px-6">
          <span>Direct download. No account required.</span>
          <button type="button" onClick={onClose} className="btn btn-ghost h-9 px-4 text-[13px]">
            Done
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function BuildRow({ build }: { build: Build }) {
  const [copied, setCopied] = useState(false);
  const [started, setStarted] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(build.hash);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-[14.5px] font-semibold">{build.name}</h3>
            <span
              className={`rounded px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] ${
                build.kind === 'Portable'
                  ? 'bg-[var(--accent-soft)] text-accent'
                  : 'border border-line text-muted'
              }`}
            >
              {build.kind === 'Portable' ? 'Recommended' : 'Dev'}
            </span>
          </div>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{build.note}</p>
        </div>
        <span className="shrink-0 text-[12px] font-medium text-muted">{build.size}</span>
      </div>

      <div className="mt-3 flex items-center gap-2 text-[11.5px] text-muted">
        <AlertTriangle size={13} className="shrink-0 text-gold" />
        <span>{build.requires}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a
          href={build.file}
          download
          onClick={() => setStarted(true)}
          className="btn btn-primary h-9 px-4 text-[13px]"
        >
          <Download size={15} />
          {started ? 'Download again' : `Download ${build.kind === 'Portable' ? 'portable' : 'dev'} build`}
        </a>
        <button
          type="button"
          onClick={copy}
          className="btn btn-ghost h-9 px-3 text-[11.5px] font-mono"
          aria-label="Copy SHA-256 checksum"
          title={build.hash}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied' : `SHA-256 ${build.hash.slice(0, 10)}…`}
        </button>
      </div>
    </div>
  );
}
