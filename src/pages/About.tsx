import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Lock, Monitor, PackageOpen, WifiOff } from 'lucide-react';
import { apps, publishedApps } from '../data/apps';
import { AppIcon } from '../components/AppIcon';

export function About() {
  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line bg-surface">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(800px 340px at 14% -20%, var(--accent-soft), transparent 70%)',
          }}
        />
        <div className="shell relative py-12 lg:py-16">
          <p className="eyebrow">About the store</p>
          <h1 className="display mt-3 max-w-[18ch] text-[42px] sm:text-[56px]">
            A short shelf, kept by <span className="editorial text-accent">one developer.</span>
          </h1>
          <p className="mt-5 max-w-[60ch] text-[14.5px] leading-relaxed text-muted">
            Nexa Store is the direct home for software I build and maintain. It is modelled on the
            clarity of the Microsoft Store, stripped of the account layer, the algorithm and the
            wrapper installers.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            {[
              [String(apps.length), 'apps listed'],
              [String(publishedApps.length), 'available now'],
              ['0', 'accounts required'],
              ['0', 'third-party trackers'],
            ].map(([value, label]) => (
              <div key={label} className="bg-surface px-5 py-5">
                <p className="text-[26px] font-semibold tracking-[-0.03em]">{value}</p>
                <p className="mt-0.5 text-[11.5px] leading-tight text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="shell py-12">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="eyebrow">The idea</p>
            <h2 className="display mt-2 max-w-[14ch] text-[30px] sm:text-[36px]">
              Software should arrive without a gate.
            </h2>
            <p className="mt-4 max-w-[40ch] text-[13.5px] leading-relaxed text-muted">
              No sign-in wall, no email capture, no “install our helper first”. Pick a build, check
              the hash, unzip it and run it.
            </p>
            <Link to="/downloads" className="btn btn-primary mt-6">
              Go to downloads
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="space-y-10">
            <section>
              <h3 className="text-[16px] font-semibold">How the shelf works</h3>
              <div className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-muted">
                <p>
                  Every published app gets a listing with real screenshots from a running build, its
                  system requirements, a version note and one or more download options. Where a
                  portable build exists, that is the recommended path.
                </p>
                <p>
                  Downloads are static files served from this site. The SHA-256 hash on the downloads
                  page is generated from the exact archive you receive, so you can verify it locally
                  before running anything.
                </p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: PackageOpen, title: 'Direct archives', body: 'ZIP files, no installer wrapper.' },
                  { icon: WifiOff, title: 'Offline first', body: 'Apps that work without a connection.' },
                  { icon: Monitor, title: 'Windows native', body: 'Built with .NET and WinForms.' },
                  { icon: Lock, title: 'Local by default', body: 'No account and no telemetry.' },
                ].map((item) => (
                  <div key={item.title} className="rounded-lg border border-line bg-surface p-4">
                    <item.icon size={16} className="text-accent" />
                    <p className="mt-2 text-[12.5px] font-semibold">{item.title}</p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-[16px] font-semibold">What this store is not</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {[
                  'Not a mirror of the Microsoft Store catalogue.',
                  'Not a marketplace with third-party sellers.',
                  'Not an account system, a newsletter or a tracking surface.',
                  'Not a place to hide the source of a build. Hashes are published.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5 py-3 text-[13px] text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-[16px] font-semibold">Ratings and follows</h3>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                The star ratings, reviews and follow buttons are saved in your browser with
                localStorage. They never travel to a server. Clearing site data resets them. This
                keeps the shelf interactive without pretending there is a review backend.
              </p>
            </section>

            <section id="support" className="scroll-mt-24 rounded-xl border border-line bg-surface p-6">
              <p className="eyebrow">Support</p>
              <h3 className="mt-2 text-[19px] font-semibold tracking-[-0.02em]">
                Something broken? Say so directly.
              </h3>
              <p className="mt-2 max-w-[52ch] text-[13px] leading-relaxed text-muted">
                Issues, install questions and feature requests go to the developer, not a call
                centre. The source and contact live on GitHub.
              </p>
              <a
                href="https://github.com/ogc16"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost mt-4 h-10 px-4 text-[13px]"
              >
                <Github size={15} />
                github.com/ogc16
                <ArrowUpRight size={13} />
              </a>
            </section>
          </div>
        </div>

        <section className="mt-16 border-t border-line pt-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">On the shelf</p>
              <h2 className="display mt-2 text-[28px] sm:text-[34px]">The current catalogue</h2>
            </div>
            <Link to="/apps" className="text-[13px] font-medium text-muted hover:text-ink">
              All apps
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((app) => (
              <Link
                key={app.slug}
                to={`/apps/${app.slug}`}
                className="card card-hover flex items-center gap-3 rounded-xl p-4"
              >
                <AppIcon name={app.icon} className="h-12 w-12 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold">{app.name}</p>
                  <p className="text-[11.5px] text-muted">
                    {app.status === 'published' ? 'Available now' : 'In development'}
                  </p>
                </div>
                <ArrowRight size={15} className="ml-auto shrink-0 text-muted" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
