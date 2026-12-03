import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  HardDrive,
  Languages,
  Link2,
  Monitor,
  Package,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import type { AppRecord } from '../data/apps';
import { apps, getApp } from '../data/apps';
import { AppCard, FollowButton } from '../components/AppCard';
import { AppIcon } from '../components/AppIcon';
import { DownloadDialog } from '../components/DownloadDialog';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { RatingStars } from '../components/RatingStars';
import { addReview, averageRating, readReviews, type Review } from '../lib/reviews';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'whats-new', label: "What's new" },
  { id: 'requirements', label: 'Requirements' },
  { id: 'reviews', label: 'Reviews' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export function AppDetail() {
  const { slug = '' } = useParams();
  const app = getApp(slug);

  if (!app) {
    return (
      <div className="shell py-24 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="display mt-3 text-[40px]">That app is not on the shelf.</h1>
        <p className="mt-3 text-muted">It may have been renamed or removed.</p>
        <Link to="/apps" className="btn btn-primary mt-6">
          Browse all apps
        </Link>
      </div>
    );
  }

  return <Detail app={app} />;
}

function Detail({ app }: { app: AppRecord }) {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [tab, setTab] = useState<TabId>('overview');
  const [reviews, setReviews] = useState<Review[]>(() => readReviews(app.slug));
  const [shared, setShared] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);

  const average = useMemo(() => averageRating(reviews), [reviews]);
  const published = app.status === 'published';
  const others = apps.filter((item) => item.slug !== app.slug).slice(0, 2);

  useEffect(() => {
    document.title = `${app.name} | Nexa Store`;
    return () => {
      document.title = 'Nexa Store | Apps for Windows';
    };
  }, [app.name]);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (['overview', 'whats-new', 'requirements', 'reviews'].includes(hash)) {
      setTab(hash as TabId);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }
  }, [app.slug]);

  const selectTab = (next: TabId) => {
    setTab(next);
    window.history.replaceState(null, '', `#${next}`);
    const top = tabsRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: app.name, text: app.tagline, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    } catch {
      setShared(false);
    }
  };

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line bg-surface">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(760px 360px at 8% -20%, var(--accent-soft), transparent 70%)',
          }}
        />
        <div className="shell relative py-8 lg:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-muted">
            <Link to="/apps" className="hover:text-ink">
              Apps
            </Link>
            <ChevronRight size={12} />
            <span className="text-ink">{app.name}</span>
          </nav>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <AppIcon name={app.icon} className="h-24 w-24 shrink-0 sm:h-28 sm:w-28" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  {app.editorsPick && (
                    <span className="tag border-accent/25 bg-accent-soft text-accent">
                      Editor&apos;s pick
                    </span>
                  )}
                  {!published && (
                    <span className="tag border-[var(--gold)]/35 text-gold">In development</span>
                  )}
                  <span className="tag">{app.category}</span>
                </div>

                <h1 className="display mt-3 text-[38px] leading-none sm:text-[48px]">{app.name}</h1>

                <p className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
                  <span>By {app.publisher}</span>
                  <BadgeCheck size={15} className="text-success" aria-label="Verified publisher" />
                  <span className="mx-1 h-3 w-px bg-line" />
                  <span>{app.platform}</span>
                  <span className="mx-1 h-3 w-px bg-line" />
                  <span>{published ? `Version ${app.version}` : 'Coming soon'}</span>
                </p>

                <p className="mt-3 max-w-[54ch] text-[14.5px] leading-relaxed text-muted">
                  {app.tagline}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 text-[13px] text-muted">
                    <RatingStars value={average} count={reviews.length} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                    <ShieldCheck size={14} />
                    {app.ageRating}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] text-muted">
                    <Globe2 size={14} />
                    {app.languages}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full shrink-0 lg:w-[260px]">
              {published ? (
                <div className="rounded-xl border border-line bg-elevated p-4 shadow-card">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[22px] font-semibold tracking-[-0.02em]">Free</span>
                    <span className="text-[12px] text-muted">{app.builds?.[0]?.size ?? app.size}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDownloadOpen(true)}
                    className="btn btn-primary mt-3 h-11 w-full"
                  >
                    <Download size={17} />
                    Get
                  </button>
                  <p className="mt-2.5 text-center text-[11.5px] text-muted">
                    Direct download. No account.
                  </p>
                </div>
              ) : (
                <div className="rounded-xl border border-line bg-elevated p-4 shadow-card">
                  <p className="text-[13px] leading-relaxed text-muted">
                    This app is still in development. Follow it to keep it on your shelf.
                  </p>
                  <div className="mt-3">
                    <FollowButton app={app} />
                  </div>
                  <p className="mt-2.5 text-center text-[11.5px] text-muted">
                    Saved in this browser.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="shell grid gap-10 py-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14 lg:py-12">
        <div className="min-w-0">
          {app.screenshots && app.screenshots.length > 0 && (
            <section id="screenshots" className="scroll-mt-24">
              <h2 className="sr-only">{app.name} screenshots</h2>
              <ScreenshotGallery screenshots={app.screenshots} appName={app.name} />
            </section>
          )}

          {!published && (
            <div
              className="grain relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-xl border border-line p-7"
              style={{
                backgroundColor: `color-mix(in srgb, ${app.accent} 13%, var(--surface))`,
              }}
            >
              <div>
                <p className="eyebrow">In development</p>
                <h2 className="display mt-2 max-w-[16ch] text-[30px] sm:text-[38px]">
                  Still on the workbench.
                </h2>
                <p className="mt-3 max-w-[48ch] text-[13.5px] leading-relaxed text-muted">
                  {app.summary}
                </p>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <FollowButton app={app} compact />
                <span className="text-[12px] text-muted">No download yet.</span>
              </div>
            </div>
          )}

          <div ref={tabsRef} className="mt-10 scroll-mt-24 border-b border-line">
            <div className="flex gap-1 overflow-x-auto no-scrollbar" role="tablist" aria-label={`${app.name} details`}>
              {tabs.map((item) => {
                const disabled = !published && item.id === 'whats-new';
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.id}
                    aria-controls={`panel-${item.id}`}
                    disabled={disabled}
                    onClick={() => selectTab(item.id)}
                    className={`relative shrink-0 px-3 py-3 text-[13px] font-medium transition-colors ${
                      tab === item.id
                        ? 'text-ink'
                        : 'text-muted hover:text-ink disabled:opacity-40'
                    }`}
                  >
                    {item.label}
                    {reviews.length > 0 && item.id === 'reviews' && (
                      <span className="ml-1.5 rounded bg-surface-2 px-1.5 py-0.5 text-[10px] text-muted">
                        {reviews.length}
                      </span>
                    )}
                    {tab === item.id && (
                      <span className="absolute inset-x-2 -bottom-px h-[2px] rounded-full bg-accent" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-7">
            {tab === 'overview' && <Overview app={app} />}
            {tab === 'whats-new' && <WhatsNew app={app} />}
            {tab === 'requirements' && <Requirements app={app} />}
            {tab === 'reviews' && (
              <Reviews
                app={app}
                reviews={reviews}
                average={average}
                onAdd={(review) => setReviews((current) => [review, ...current])}
              />
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card rounded-xl p-5">
            <h2 className="eyebrow">Information</h2>
            <dl className="mt-4 space-y-3 text-[12.5px]">
              <InfoRow icon={Users} label="Publisher" value={app.publisher} />
              <InfoRow icon={Package} label="Version" value={published ? app.version : 'TBA'} />
              <InfoRow icon={CalendarDays} label="Updated" value={app.updated} />
              <InfoRow icon={Monitor} label="Platform" value={app.platform} />
              <InfoRow icon={HardDrive} label="Size" value={app.size} />
              <InfoRow icon={Languages} label="Languages" value={app.languages} />
              <InfoRow icon={ShieldCheck} label="Age rating" value={app.ageRating} />
            </dl>

            {published && (
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="btn btn-primary mt-5 w-full"
              >
                <Download size={16} />
                Download
              </button>
            )}
          </div>

          <div className="card rounded-xl p-5">
            <h2 className="eyebrow">Developer</h2>
            <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
              Built and maintained by one developer. Direct support, no outsourced storefront.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Link to="/about" className="btn btn-ghost h-9 justify-between px-3 text-[12.5px]">
                About the store
                <ChevronRight size={14} />
              </Link>
              {app.reportUrl && (
                <a
                  href={app.reportUrl}
                  className="btn btn-ghost h-9 justify-between px-3 text-[12.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText size={14} />
                    Project report
                  </span>
                  <ChevronRight size={14} />
                </a>
              )}
              {app.links?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost h-9 justify-between px-3 text-[12.5px]"
                >
                  <span className="inline-flex items-center gap-2">
                    <ExternalLink size={14} />
                    {link.label}
                  </span>
                  <ChevronRight size={14} />
                </a>
              ))}
              <button
                type="button"
                onClick={share}
                className="btn btn-ghost h-9 justify-between px-3 text-[12.5px]"
              >
                <span className="inline-flex items-center gap-2">
                  {shared ? <Check size={14} /> : <Link2 size={14} />}
                  {shared ? 'Link copied' : 'Share this app'}
                </span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-line p-4">
            <p className="text-[11.5px] leading-relaxed text-muted">
              Downloads are served directly from this site. Scan the published checksum on the{' '}
              <Link to="/downloads" className="link-underline text-ink">
                downloads page
              </Link>{' '}
              before you install.
            </p>
          </div>
        </aside>
      </div>

      <section className="shell border-t border-line pt-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Keep looking</p>
            <h2 className="display mt-2 text-[28px] sm:text-[34px]">More</h2>
          </div>
          <Link to="/apps" className="hidden items-center gap-1.5 text-[13px] font-medium text-muted hover:text-ink sm:inline-flex">
            All apps
            <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {others.map((item) => (
            <AppCard key={item.slug} app={item} variant="row" />
          ))}
        </div>
      </section>

      {published && (
        <DownloadDialog app={app} open={downloadOpen} onClose={() => setDownloadOpen(false)} />
      )}
    </>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Users;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="inline-flex shrink-0 items-center gap-1.5 text-muted">
        <Icon size={13} />
        {label}
      </dt>
      <dd className="min-w-0 text-right font-medium leading-snug">{value}</dd>
    </div>
  );
}

function Overview({ app }: { app: AppRecord }) {
  return (
    <div id="panel-overview" role="tabpanel" className="animate-fade">
      <div className="prose-store">
        {app.description.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>

      <h3 className="mt-8 text-[15px] font-semibold">Highlights</h3>
      <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
        {app.features.map((feature) => (
          <div key={feature.title} className="border-t border-line py-4">
            <h4 className="text-[13.5px] font-semibold">{feature.title}</h4>
            <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{feature.body}</p>
          </div>
        ))}
      </div>

      {app.slug === 'nexamart-pos' && (
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {[
            ['12', 'database tables'],
            ['7', 'workspaces'],
            ['9', 'captured screens'],
            ['58mm', 'thermal receipts'],
          ].map(([value, label]) => (
            <div key={label} className="bg-surface px-4 py-4">
              <p className="text-[20px] font-semibold tracking-[-0.02em]">{value}</p>
              <p className="mt-0.5 text-[11.5px] leading-tight text-muted">{label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-2">
        {app.categories.map((category) => (
          <Link key={category} to={`/apps?category=${encodeURIComponent(category)}`} className="tag hover:border-accent/40 hover:text-accent">
            {category}
          </Link>
        ))}
        <span className="tag">Offline</span>
        <span className="tag">No account</span>
      </div>
    </div>
  );
}

function WhatsNew({ app }: { app: AppRecord }) {
  return (
    <div id="panel-whats-new" role="tabpanel" className="animate-fade">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 className="text-[17px] font-semibold">Version {app.version}</h2>
          <p className="mt-0.5 text-[12.5px] text-muted">Released {app.updated}</p>
        </div>
        <span className="tag border-success/30 text-success">Latest</span>
      </div>
      <ul className="mt-5 space-y-3">
        {app.whatsNew.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
              <Check size={12} />
            </span>
            <span className="text-[13.5px] leading-relaxed text-muted">{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-7 rounded-lg border border-line bg-surface px-4 py-3 text-[12px] leading-relaxed text-muted">
        Previous versions are not archived on this store. The portable build always contains the
        latest release.
      </div>
    </div>
  );
}

function Requirements({ app }: { app: AppRecord }) {
  return (
    <div id="panel-requirements" role="tabpanel" className="animate-fade">
      <dl className="divide-y divide-line border-y border-line">
        {app.requirements.map((row) => (
          <div key={row.label} className="grid grid-cols-[150px_1fr] gap-4 py-3.5">
            <dt className="text-[12.5px] text-muted">{row.label}</dt>
            <dd className="text-[13px] font-medium leading-relaxed">{row.value}</dd>
          </div>
        ))}
      </dl>

      {app.builds && (
        <div className="mt-7">
          <h3 className="text-[15px] font-semibold">Choose a build</h3>
          <div className="mt-3 space-y-2">
            {app.builds.map((build) => (
              <a
                key={build.id}
                href={build.file}
                download
                className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface px-4 py-3 transition-colors hover:bg-surface-2"
              >
                <div>
                  <p className="text-[13px] font-semibold">
                    {build.name} <span className="ml-1 font-normal text-muted">· {build.size}</span>
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-muted">{build.requires}</p>
                </div>
                <Download size={16} className="shrink-0 text-accent" />
              </a>
            ))}
          </div>
          <p className="mt-3 text-[12px] text-muted">
            The portable build needs no runtime. The developer build needs the .NET 10 Desktop
            Runtime.
          </p>
        </div>
      )}
    </div>
  );
}

function Reviews({
  app,
  reviews,
  average,
  onAdd,
}: {
  app: AppRecord;
  reviews: Review[];
  average: number | null;
  onAdd: (review: Review) => void;
}) {
  return (
    <div id="panel-reviews" role="tabpanel" className="animate-fade">
      <div className="flex flex-col gap-6 rounded-xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="eyebrow">Average rating</p>
          <div className="mt-2 flex items-end gap-3">
            <span className="text-[40px] font-semibold leading-none tracking-[-0.03em]">
              {average ? average.toFixed(1) : 'New'}
            </span>
            <div className="pb-1">
              <RatingStars value={average} count={reviews.length} showCount={false} />
              <p className="mt-0.5 text-[11.5px] text-muted">
                {reviews.length === 0
                  ? 'No ratings yet'
                  : `${reviews.length} rating${reviews.length === 1 ? '' : 's'} in this browser`}
              </p>
            </div>
          </div>
        </div>
        <p className="max-w-[34ch] text-[12px] leading-relaxed text-muted">
          Ratings on this store are stored locally in your browser. There is no review server and no
          account attached to them.
        </p>
      </div>

      <ReviewForm app={app} onAdd={onAdd} />

      <div className="mt-8">
        <h3 className="text-[15px] font-semibold">Recent reviews</h3>
        {reviews.length === 0 ? (
          <div className="mt-3 rounded-lg border border-dashed border-line px-5 py-10 text-center">
            <Star size={22} className="mx-auto text-line" />
            <p className="mt-3 text-[13.5px] font-medium">Be the first to review {app.name}</p>
            <p className="mt-1 text-[12px] text-muted">Your review stays in this browser.</p>
          </div>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {reviews.map((review) => (
              <li key={review.id} className="py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-[12px] font-semibold uppercase text-accent">
                      {review.name.slice(0, 1) || 'A'}
                    </span>
                    <div>
                      <p className="text-[13px] font-semibold">{review.name || 'Anonymous'}</p>
                      <RatingStars value={review.rating} showCount={false} size={12} />
                    </div>
                  </div>
                  <time className="text-[11.5px] text-muted" dateTime={review.createdAt}>
                    {new Date(review.createdAt).toLocaleDateString(undefined, {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </time>
                </div>
                {review.title && <p className="mt-3 text-[13.5px] font-semibold">{review.title}</p>}
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{review.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function ReviewForm({ app, onAdd }: { app: AppRecord; onAdd: (review: Review) => void }) {
  const [rating, setRating] = useState(0);
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (rating === 0) {
      setError('Choose a star rating first.');
      return;
    }
    if (body.trim().length < 10) {
      setError('Write at least a sentence so the review is useful.');
      return;
    }
    const review = addReview({
      appSlug: app.slug,
      name: name.trim() || 'Anonymous',
      rating,
      title: title.trim(),
      body: body.trim(),
    });
    onAdd(review);
    setRating(0);
    setName('');
    setTitle('');
    setBody('');
    setError('');
    setDone(true);
    window.setTimeout(() => setDone(false), 2500);
  };

  return (
    <form onSubmit={submit} className="mt-5 rounded-xl border border-line bg-surface p-5">
      <h3 className="text-[14px] font-semibold">Write a review</h3>
      <div className="mt-3 flex items-center gap-2">
        <span className="text-[12.5px] text-muted">Your rating</span>
        <div className="flex gap-0.5" role="group" aria-label="Star rating">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setRating(value);
                setError('');
              }}
              aria-label={`${value} star${value === 1 ? '' : 's'}`}
              aria-pressed={rating === value}
              className="rounded p-0.5"
            >
              <Star
                size={18}
                className={
                  value <= rating ? 'fill-gold text-gold' : 'text-line transition-colors hover:text-gold'
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            placeholder="Your name (optional)"
            className="h-9 w-full rounded-md border border-line bg-canvas px-3 text-[12.5px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
        </label>
        <label className="block">
          <span className="sr-only">Review title</span>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={80}
            placeholder="Review title (optional)"
            className="h-9 w-full rounded-md border border-line bg-canvas px-3 text-[12.5px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="sr-only">Your review</span>
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          maxLength={600}
          rows={3}
          placeholder="What worked, what did not, and who should use it."
          className="w-full resize-y rounded-md border border-line bg-canvas px-3 py-2 text-[12.5px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
        />
      </label>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          {error && <p className="text-[11.5px] font-medium text-[#B91C1C]">{error}</p>}
          {done && (
            <p className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-success">
              <Check size={13} />
              Review saved in this browser.
            </p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button type="submit" className="btn btn-primary h-9 px-4 text-[12.5px]">
            Post review
          </button>
        </div>
      </div>
    </form>
  );
}
