import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  MonitorSmartphone,
  ReceiptText,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { apps, categoryCounts, getApp, platformGroups, upcomingApps } from '../data/apps';
import { AppCard } from '../components/AppCard';
import { AppIcon } from '../components/AppIcon';
import { DownloadDialog } from '../components/DownloadDialog';

export function Home() {
  const nexamart = getApp('nexamart-pos')!;
  const [downloadOpen, setDownloadOpen] = useState(false);

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-line">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(900px 420px at 12% -10%, var(--accent-soft), transparent 70%)',
          }}
        />
        <div className="shell relative grid gap-12 pb-16 pt-12 lg:grid-cols-[1fr_1.08fr] lg:items-center lg:gap-8 lg:pb-20 lg:pt-16">
          <div className="max-w-[560px] animate-rise">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag border-accent/25 bg-accent-soft text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Featured app
              </span>
              <span className="eyebrow">Windows 10 and 11</span>
            </div>

            <h1 className="display mt-6 text-[44px] sm:text-[56px] lg:text-[66px] xl:text-[74px]">
              The shop floor,
              <br />
              in <span className="editorial text-accent">one window.</span>
            </h1>

            <p className="mt-6 max-w-[46ch] text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
              NexaMart POS puts checkout, stock, customers, receipts and reports into a single
              offline Windows app. It opens fast, keeps working when the internet does not, and
              writes every sale as one auditable transaction.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="btn btn-primary h-11 px-6 text-[14.5px]"
              >
                <Download size={17} />
                Get NexaMart POS
              </button>
              <Link to="/apps/nexamart-pos" className="btn btn-ghost h-11 px-5 text-[14.5px]">
                See what is inside
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted">
              <span className="font-medium text-ink">Free</span>
              <span className="h-3 w-px bg-line" />
              <span>46.6 MB download</span>
              <span className="h-3 w-px bg-line" />
              <span>No account required</span>
            </div>
          </div>

          <div className="hero-collage relative mx-auto w-full max-w-[680px] animate-rise [animation-delay:120ms]">
            <div className="hero-shot hero-shot-main relative overflow-hidden rounded-xl border border-line bg-surface shadow-[0_32px_80px_-40px_rgba(23,19,20,0.55)]">
              <img
                src={`${import.meta.env.BASE_URL}screenshots/01_dashboard.png`}
                alt="NexaMart POS dashboard with daily sales, low stock and recent transactions"
                className="aspect-[1942/1030] w-full object-cover object-top"
                fetchPriority="high"
              />
              <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2.5">
                <span className="font-mono text-[10.5px] tracking-wide text-muted">
                  NexaMart POS / dashboard
                </span>
                <span className="inline-flex items-center gap-1.5 text-[10.5px] text-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-success" />
                  Live data
                </span>
              </div>
            </div>

            <div className="hero-shot hero-shot-side absolute -bottom-8 -left-4 hidden w-[42%] overflow-hidden rounded-lg border border-line bg-surface shadow-[0_24px_50px_-30px_rgba(23,19,20,0.6)] sm:block lg:-left-10">
              <img
                src={`${import.meta.env.BASE_URL}screenshots/03_pos.png`}
                alt="NexaMart POS checkout with product tiles, cart and payment totals"
                className="aspect-[1942/1030] w-full object-cover object-top"
                loading="lazy"
              />
            </div>

            <div className="absolute -right-2 -top-4 hidden items-center gap-2 rounded-md border border-line bg-elevated/95 px-3 py-2 text-[11.5px] font-medium shadow-card backdrop-blur sm:flex lg:-right-5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-soft)] text-accent">
                <ShieldCheck size={12} />
              </span>
              Offline ready
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="shell grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
          {[
            { icon: WifiOff, title: 'Offline by design', body: 'Local SQLite, seeded on first run' },
            { icon: ReceiptText, title: '58mm receipts', body: 'Signed QR on every receipt' },
            { icon: ShieldCheck, title: 'Atomic sales', body: 'Commit fully or roll back' },
            { icon: MonitorSmartphone, title: 'Fits the counter', body: 'Adaptive, touch-friendly layout' },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 px-1 py-5 md:px-6">
              <item.icon size={17} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-[12.5px] font-semibold leading-tight">{item.title}</p>
                <p className="mt-1 text-[11.5px] leading-snug text-muted">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pt-16 lg:pt-20">
        <SectionHeading
          eyebrow="The only published app, for now"
          title="Built for the counter, not the demo."
          action={{ label: 'All apps', to: '/apps' }}
        />

        <Spotlight />

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">What it handles</p>
            <h2 className="display mt-3 max-w-[12ch] text-[32px] sm:text-[40px]">
              A full shift, start to close.
            </h2>
            <p className="mt-4 max-w-[42ch] text-[14px] leading-relaxed text-muted">
              Six connected workspaces share one database, one theme and one keyboard-first flow.
              Nothing is a disconnected module.
            </p>
            <Link
              to="/apps/nexamart-pos#overview"
              className="btn btn-ghost mt-6 h-10 px-4 text-[13px]"
            >
              Read the full description
              <ArrowUpRight size={15} />
            </Link>
          </div>

          <ol className="divide-y divide-line border-y border-line">
            {[
              {
                n: '01',
                title: 'Ring up a sale',
                body: 'Scan a QR label, type a SKU or tap a favourite. Split the tender across cash, mobile money and card.',
              },
              {
                n: '02',
                title: 'Keep stock honest',
                body: 'Sales decrement stock inside the same transaction. Low-stock rows surface before the shelf runs empty.',
              },
              {
                n: '03',
                title: 'Hand over a receipt',
                body: 'Print 58mm thermal receipts or save a PNG with a signed QR fingerprint.',
              },
              {
                n: '04',
                title: 'Close with answers',
                body: 'Payment mix, daily sales, top customers and stock value are one click from the report centre.',
              },
            ].map((item) => (
              <li key={item.n} className="grid grid-cols-[44px_1fr] gap-3 py-5">
                <span className="pt-0.5 font-mono text-[11px] text-muted">{item.n}</span>
                <div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-1 max-w-[52ch] text-[13px] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell pt-20">
        <SectionHeading
          eyebrow="Coming next"
          title="More in the workshop."
          action={{ label: 'Coming soon', to: '/apps?status=coming-soon' }}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {upcomingApps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>

      <section className="shell pt-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 className="display mt-2 text-[30px] sm:text-[36px]">By platform</h2>
          </div>
          <p className="max-w-[38ch] text-[13px] leading-relaxed text-muted">
            Pick the device you are on. Apps are grouped for phone and desktop.
          </p>
        </div>

        <div className="mt-7 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
          {platformGroups.map((platform) => {
            const count = apps.filter((app) => app.platforms.includes(platform)).length;
            return (
              <Link
                key={platform}
                to={`/apps?platform=${encodeURIComponent(platform)}`}
                className="group flex items-center justify-between bg-surface px-5 py-6 transition-colors hover:bg-accent-soft"
              >
                <div>
                  <span className="text-[19px] font-semibold tracking-[-0.02em]">{platform}</span>
                  <span className="mt-1 block text-[12px] text-muted">
                    {count} {count === 1 ? 'app' : 'apps'}
                  </span>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="shell pt-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Browse</p>
            <h2 className="display mt-2 text-[30px] sm:text-[36px]">By category</h2>
          </div>
          <p className="max-w-[38ch] text-[13px] leading-relaxed text-muted">
            Small catalogue, wide categories. Every listing is built and maintained by the same
            developer.
          </p>
        </div>

        <div className="mt-7 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {categoryCounts.map((category) => (
            <Link
              key={category.name}
              to={`/apps?category=${encodeURIComponent(category.name)}`}
              className="group flex items-center justify-between bg-surface px-5 py-6 transition-colors hover:bg-accent-soft"
            >
              <div>
                <span className="text-[19px] font-semibold tracking-[-0.02em]">{category.name}</span>
                <span className="mt-1 block text-[12px] text-muted">
                  {category.count} {category.count === 1 ? 'app' : 'apps'}
                </span>
              </div>
              <ArrowUpRight
                size={18}
                className="text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          ))}
        </div>
      </section>

      <section className="shell pt-20">
        <div className="grid gap-10 rounded-2xl border border-line bg-surface p-7 sm:p-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:p-12">
          <div>
            <p className="eyebrow">The store</p>
            <h2 className="display mt-3 max-w-[14ch] text-[32px] sm:text-[40px]">
              No accounts. No trackers. No wrapper.
            </h2>
          </div>
          <div className="space-y-4 text-[14px] leading-relaxed text-muted">
            <p>
              Nexa Store is a direct shelf for software built by one developer. There is no sign-in
              gate, no telemetry and no third-party checkout between you and the download.
            </p>
            <p>
              Reviews and follow buttons on this site are stored in your browser only. They are there
              to make the shelf useful, not to build a profile of you.
            </p>
            <Link to="/about" className="link-underline inline-flex items-center gap-1.5 font-medium text-ink">
              How this store works
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <DownloadDialog app={nexamart} open={downloadOpen} onClose={() => setDownloadOpen(false)} />
    </>
  );
}

function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: { label: string; to: string };
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display mt-2 text-[30px] sm:text-[38px]">{title}</h2>
      </div>
      {action && (
        <Link
          to={action.to}
          className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          {action.label}
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

function Spotlight() {
  const app = getApp('nexamart-pos')!;
  return (
    <div className="card grid overflow-hidden rounded-2xl lg:grid-cols-[1.25fr_1fr]">
      <div className="relative min-h-[260px] bg-surface-2">
        <img
          src={`${import.meta.env.BASE_URL}screenshots/06_reports.png`}
          alt="NexaMart POS report centre with sales by payment method and top sellers"
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded bg-black/55 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur">
          Editor&apos;s pick
        </span>
      </div>
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center gap-3">
            <AppIcon name={app.icon} className="h-12 w-12" />
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.09em] text-muted">
                {app.category} · {app.platform}
              </p>
              <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{app.name}</h3>
            </div>
          </div>
          <p className="mt-4 text-[14px] leading-relaxed text-muted">{app.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Offline', 'SQLite', 'QR receipts', 'Split payments'].map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <Link to={`/apps/${app.slug}`} className="btn btn-primary">
            Get
          </Link>
          <span className="text-[12px] text-muted">Free · v{app.version}</span>
        </div>
      </div>
    </div>
  );
}
