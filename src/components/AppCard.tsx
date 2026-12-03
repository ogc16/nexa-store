import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Bell, Check, ChevronRight } from 'lucide-react';
import type { AppRecord } from '../data/apps';
import { AppIcon } from './AppIcon';
import { RatingStars } from './RatingStars';
import { isFollowing, toggleFollow } from '../lib/follow';

export function AppCard({ app, variant = 'tile' }: { app: AppRecord; variant?: 'tile' | 'row' }) {
  if (variant === 'row') return <AppRow app={app} />;
  return <AppTile app={app} />;
}

function AppTile({ app }: { app: AppRecord }) {
  const published = app.status === 'published';
  const cover = app.screenshots?.[0];

  return (
    <Link
      to={`/apps/${app.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden rounded-xl"
      aria-label={`${app.name}, ${app.tagline}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
        {published && cover ? (
          <img
            src={cover.src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <div
            className="grain relative flex h-full w-full items-center justify-center overflow-hidden"
            style={{
              backgroundColor: `color-mix(in srgb, ${app.accent} 16%, var(--surface))`,
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-8 -right-1 select-none text-[170px] font-semibold leading-none tracking-[-0.08em] opacity-[0.09]"
              style={{ color: app.accent }}
            >
              {app.name.charAt(0)}
            </span>
            <AppIcon name={app.icon} className="relative h-16 w-16" />
            <div
              className="absolute inset-x-0 bottom-0 h-1/2"
              style={{ background: `linear-gradient(to top, ${app.accent}26, transparent)` }}
            />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />
        <div className="absolute left-3 top-3 flex gap-2">
          {app.editorsPick && (
            <span className="rounded bg-[#F7EAEC] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#7A1E2B] shadow-sm">
              Editor&apos;s pick
            </span>
          )}
          {!published && (
            <span className="rounded bg-black/55 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-md">
              Coming soon
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4">
        <div className="-mt-8 mb-3 flex items-end justify-between">
          <AppIcon name={app.icon} className="h-[64px] w-[64px] ring-4 ring-surface" />
          <span className="pb-1 text-[12px] font-medium text-muted">
            {published ? 'Free' : app.platform}
          </span>
        </div>
        <h3 className="text-[17px] font-semibold leading-tight tracking-[-0.015em]">{app.name}</h3>
        <p className="mt-1 line-clamp-2 min-h-[38px] text-[13px] leading-[1.45] text-muted">
          {app.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-muted">
            {app.category} · {app.platform}
          </span>
          <ChevronRight
            size={16}
            className="text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </div>
      </div>
    </Link>
  );
}

function AppRow({ app }: { app: AppRecord }) {
  return (
    <Link
      to={`/apps/${app.slug}`}
      className="card card-hover group flex items-center gap-4 rounded-xl p-3 pr-4"
    >
      <AppIcon name={app.icon} className="h-14 w-14 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate text-[15px] font-semibold tracking-[-0.01em]">{app.name}</h3>
          {app.status === 'coming-soon' && (
            <span className="rounded border border-line px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-muted">
              Soon
            </span>
          )}
        </div>
        <p className="truncate text-[12.5px] text-muted">{app.tagline}</p>
        <div className="mt-1 flex items-center gap-2">
          {app.status === 'published' ? (
            <RatingStars value={app.rating?.average ?? null} count={app.rating?.count} size={12} />
          ) : (
            <span className="text-[11.5px] text-muted">In development</span>
          )}
        </div>
      </div>
      <span className="hidden shrink-0 text-[12.5px] font-semibold sm:block">
        {app.status === 'published' ? 'Free' : 'Soon'}
      </span>
      <ChevronRight
        size={16}
        className="shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
      />
    </Link>
  );
}

export function FollowButton({ app, compact = false }: { app: AppRecord; compact?: boolean }) {
  const [following, setFollowing] = useState(() => isFollowing(app.slug));

  return (
    <button
      type="button"
      aria-pressed={following}
      title="Saved in this browser"
      onClick={() => setFollowing(toggleFollow(app.slug))}
      className={`btn ${following ? 'btn-ghost' : 'btn-primary'} ${
        compact ? 'h-9 px-4 text-[13px]' : 'w-full'
      }`}
    >
      {following ? <Check size={15} /> : <Bell size={15} />}
      {following ? 'Following' : 'Notify me'}
    </button>
  );
}
