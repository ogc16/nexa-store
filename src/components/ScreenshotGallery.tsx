import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Screenshot } from '../data/apps';

export function ScreenshotGallery({
  screenshots,
  appName,
}: {
  screenshots: Screenshot[];
  appName: string;
}) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = screenshots.length;

  const go = useCallback(
    (direction: 1 | -1) => setIndex((current) => (current + direction + total) % total),
    [total],
  );

  useEffect(() => {
    if (!lightbox) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(false);
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', onKey);
    };
  }, [lightbox, go]);

  const current = screenshots[index];

  return (
    <section aria-label={`${appName} screenshots`}>
      <div className="group relative overflow-hidden rounded-xl border border-line bg-surface-2">
        <div className="aspect-[1942/1030] overflow-hidden bg-surface-2">
          <img
            src={current.src}
            alt={current.alt}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-line bg-elevated/90 text-ink shadow-sm backdrop-blur hover:bg-elevated"
          aria-label="Open screenshot full screen"
        >
          <Expand size={15} />
        </button>

        <div className="absolute inset-x-3 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between">
          <GalleryArrow direction="previous" onClick={() => go(-1)} />
          <GalleryArrow direction="next" onClick={() => go(1)} />
        </div>

        <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2">
          <p className="truncate pr-4 text-[12px] text-muted">{current.caption}</p>
          <span className="shrink-0 font-mono text-[11px] text-muted">
            {index + 1} / {total}
          </span>
        </div>
      </div>

      <div className="gallery-track mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Screenshot thumbnails">
        {screenshots.map((shot, i) => (
          <button
            key={shot.src}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show screenshot ${i + 1}: ${shot.caption}`}
            onClick={() => setIndex(i)}
            className={`h-14 w-[88px] shrink-0 overflow-hidden rounded-md border-2 bg-surface-2 p-0.5 transition-colors ${
              i === index
                ? 'border-accent'
                : 'border-transparent hover:border-line'
            }`}
          >
            <img src={shot.src} alt="" className="h-full w-full rounded object-cover object-top" />
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-[#0B0909]/95 animate-fade"
          role="dialog"
          aria-modal="true"
          aria-label={`${appName} screenshot ${index + 1} of ${total}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLightbox(false);
          }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white/80 sm:px-6">
            <span className="font-mono text-[12px]">
              {index + 1} / {total}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setLightbox(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-white/10"
              aria-label="Close screenshot viewer"
            >
              <X size={20} />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-2 pb-2 sm:px-14">
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[78vh] max-w-full rounded-md object-contain shadow-2xl"
            />
            <div className="absolute inset-y-0 left-2 hidden items-center sm:flex">
              <GalleryArrow direction="previous" onClick={() => go(-1)} dark />
            </div>
            <div className="absolute inset-y-0 right-2 hidden items-center sm:flex">
              <GalleryArrow direction="next" onClick={() => go(1)} dark />
            </div>
          </div>

          <p className="px-6 pb-6 text-center text-[12.5px] text-white/65">{current.caption}</p>
        </div>
      )}
    </section>
  );
}

function GalleryArrow({
  direction,
  onClick,
  dark = false,
}: {
  direction: 'previous' | 'next';
  onClick: () => void;
  dark?: boolean;
}) {
  const Icon = direction === 'previous' ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'previous' ? 'Previous screenshot' : 'Next screenshot'}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
        dark
          ? 'border-white/15 bg-black/40 text-white/80 hover:bg-black/70 hover:text-white'
          : 'border-line bg-elevated text-ink shadow-card hover:bg-surface-2'
      }`}
    >
      <Icon size={17} />
    </button>
  );
}
