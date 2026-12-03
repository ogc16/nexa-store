import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileArchive,
  FileText,
  FolderOpen,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { publishedApps, upcomingApps, type Build } from '../data/apps';
import { AppIcon } from '../components/AppIcon';

export function Downloads() {
  const downloadableApps = publishedApps.filter((app) => app.builds && app.builds.length > 0);
  const allBuilds = downloadableApps.flatMap((app) =>
    (app.builds ?? []).map((build) => ({ ...build, appName: app.name, version: app.version })),
  );
  const primaryBuild = allBuilds[0];

  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line bg-surface">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(760px 320px at 10% -20%, var(--accent-soft), transparent 70%)',
          }}
        />
        <div className="shell relative py-12 lg:py-16">
          <p className="eyebrow">Downloads</p>
          <h1 className="display mt-3 max-w-[16ch] text-[44px] sm:text-[58px]">
            Direct from the <span className="editorial text-accent">shelf.</span>
          </h1>
          <p className="mt-5 max-w-[58ch] text-[14.5px] leading-relaxed text-muted">
            Every build is served directly from this site. Check the published SHA-256 hash, extract
            the archive, and run the app. No installer, no account, no wrapper.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-[12.5px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-success" />
              SHA-256 published
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileArchive size={14} />
              ZIP archives
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FolderOpen size={14} />
              No installer
            </span>
          </div>
        </div>
      </section>

      <div className="shell py-12">
        <div className="space-y-14">
          {downloadableApps.map((app) => (
            <section key={app.slug} aria-labelledby={`downloads-${app.slug}`}>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <AppIcon name={app.icon} className="h-11 w-11 shrink-0" />
                <div>
                  <p className="eyebrow">{app.category}</p>
                  <h2 id={`downloads-${app.slug}`} className="text-[24px] font-semibold tracking-[-0.02em]">
                    {app.name}
                  </h2>
                </div>
                <span className="tag sm:ml-auto">v{app.version}</span>
              </div>

              <div className="grid auto-rows-fr gap-5 lg:grid-cols-2">
                {app.builds?.map((build) => (
                  <BuildCard
                    key={build.id}
                    build={build}
                    appName={app.name}
                    version={app.version}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <section id="install" className="scroll-mt-24">
            <p className="eyebrow">Install guide</p>
            <h2 className="display mt-2 text-[30px] sm:text-[36px]">Four steps, then run.</h2>

            <ol className="mt-6 space-y-0 divide-y divide-line border-y border-line">
              {[
                {
                  title: 'Extract the archive',
                  body: 'Right click the downloaded ZIP and choose Extract All. Keep the extracted folder together. The exe needs the files beside it.',
                },
                {
                  title: 'Run the app',
                  body: 'Double click the app exe inside the extracted folder. No installer, no registry changes and no services are added to Windows.',
                },
                {
                  title: 'Clear SmartScreen once',
                  body: 'These builds are not code signed. If Windows shows “Unknown publisher”, choose More info then Run anyway.',
                },
                {
                  title: 'Let it set up local data',
                  body: 'On first launch, the app creates its local data files beside the exe. After that, it is ready to use.',
                },
              ].map((step, index) => (
                <li key={step.title} className="grid grid-cols-[38px_1fr] gap-3 py-5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line font-mono text-[11px] text-muted">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-[14px] font-semibold">{step.title}</h3>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-line bg-surface px-4 py-3">
              <AlertTriangle size={15} className="mt-0.5 shrink-0 text-gold" />
              <p className="text-[12px] leading-relaxed text-muted">
                Developer builds need the{' '}
                <a
                  href="https://dotnet.microsoft.com/download/dotnet/10.0"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline font-medium text-ink"
                >
                  .NET 10 Desktop Runtime (x64)
                </a>
                . Portable builds run without an extra runtime install.
              </p>
            </div>
          </section>

          <section id="verify" className="scroll-mt-24">
            <p className="eyebrow">Integrity</p>
            <h2 className="display mt-2 text-[30px] sm:text-[36px]">Check what you downloaded.</h2>
            <p className="mt-4 max-w-[46ch] text-[13.5px] leading-relaxed text-muted">
              Every build has a published SHA-256 hash. Compare it in PowerShell before you run the
              exe. A mismatch means the file was changed or did not finish downloading.
            </p>

            {primaryBuild && (
              <CodeBlock
                command={`Get-FileHash .\\${primaryBuild.file.split('/').pop()} -Algorithm SHA256`}
              />
            )}

            <div className="mt-6 overflow-hidden rounded-xl border border-line">
              <div className="border-b border-line bg-surface-2 px-4 py-2.5">
                <p className="eyebrow">Published hashes</p>
              </div>
              <ul className="divide-y divide-line bg-surface">
                {allBuilds.map((build) => (
                  <HashRow key={`${build.appName}-${build.id}`} label={`${build.appName} - ${build.name}`} hash={build.hash} />
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section className="mt-16 grid gap-5 rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <AppIcon name="nexamart" className="h-14 w-14" />
          <div>
            <p className="eyebrow">Documentation</p>
            <h2 className="mt-1 text-[19px] font-semibold tracking-[-0.02em]">
              NexaMart POS design and code report
            </h2>
            <p className="mt-1 max-w-[58ch] text-[12.5px] leading-relaxed text-muted">
              Schema, UML diagrams, class listings, test notes and the complete screenshot set from
              the NexaMart POS build.
            </p>
          </div>
          <a href={`${import.meta.env.BASE_URL}downloads/NexaMartPOS-project-report.pdf`} className="btn btn-ghost h-10 px-4 text-[13px]">
            <FileText size={15} />
            Open PDF
          </a>
        </section>

        <section className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Also on the shelf</p>
              <h2 className="display mt-2 text-[26px] sm:text-[30px]">Apps in the workshop</h2>
            </div>
            <Link to="/apps?status=coming-soon" className="text-[13px] font-medium text-muted hover:text-ink">
              See what is coming
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingApps.map((item) => (
              <Link
                key={item.slug}
                to={`/apps/${item.slug}`}
                className="card card-hover flex items-center gap-3 rounded-xl p-3"
              >
                <AppIcon name={item.icon} className="h-11 w-11 shrink-0" />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold">{item.name}</p>
                  <p className="truncate text-[12px] text-muted">{item.tagline}</p>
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

function BuildCard({
  build,
  appName,
  version,
}: {
  build: Build;
  appName: string;
  version: string;
}) {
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

  const recommended = build.kind === 'Portable';

  return (
    <div
      className={`flex h-full flex-col rounded-2xl border p-6 ${
        recommended ? 'border-accent/30 bg-surface shadow-card' : 'border-line bg-surface'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-[19px] font-semibold tracking-[-0.02em]">{build.name}</h2>
            {recommended && <span className="tag border-accent/25 bg-accent-soft text-accent">Recommended</span>}
          </div>
          <p className="mt-1 text-[12px] text-muted">
            {appName} v{version} · {build.size}
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
          <FileArchive size={18} />
        </span>
      </div>

      <p className="mt-4 text-[13px] leading-relaxed text-muted">{build.note}</p>

      <div className="mt-4 rounded-lg border border-line bg-canvas px-3 py-2.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">Requires</p>
        <p className="mt-0.5 text-[12px] leading-snug">{build.requires}</p>
      </div>

      <div className="mt-auto pt-5">
        <a
          href={build.file}
          download
          onClick={() => setStarted(true)}
          className={`btn w-full ${recommended ? 'btn-primary' : 'btn-ghost'}`}
        >
          <Download size={16} />
          {started ? 'Download again' : `Download ${build.kind === 'Portable' ? 'portable' : 'developer'} build`}
        </a>
        <button
          type="button"
          onClick={copy}
          className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-2 py-1.5 font-mono text-[10.5px] text-muted transition-colors hover:bg-surface-2 hover:text-ink"
          title={build.hash}
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? 'Checksum copied' : `SHA-256 ${build.hash.slice(0, 16)}…`}
        </button>
      </div>
    </div>
  );
}

function CodeBlock({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-5 overflow-hidden rounded-lg border border-line bg-[#171314] text-[#F7F5F2]">
      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-white/55">
          <Terminal size={12} />
          PowerShell
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 rounded px-1.5 py-1 font-mono text-[10.5px] text-white/60 hover:bg-white/10 hover:text-white"
        >
          {copied ? <Check size={11} /> : <Copy size={11} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3 font-mono text-[11.5px] leading-relaxed">
        <code>{command}</code>
      </pre>
    </div>
  );
}

function HashRow({ label, hash }: { label: string; hash: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <li className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <span className="text-[12px] font-medium">{label}</span>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(hash);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(false);
          }
        }}
        className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-muted hover:text-ink"
        title={hash}
      >
        {copied ? <Check size={11} /> : <Copy size={11} />}
        {hash.slice(0, 32)}…
      </button>
    </li>
  );
}
