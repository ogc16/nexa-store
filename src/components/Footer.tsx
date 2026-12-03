import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { publishedApps, upcomingApps } from '../data/apps';
import { StoreLogo } from './AppIcon';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="shell py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Nexa Store home">
              <StoreLogo className="h-9 w-9" />
              <span className="text-[18px] font-semibold tracking-[-0.02em]">
                Nexa<span className="text-muted"> Store</span>
              </span>
            </Link>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-relaxed text-muted">
              A small, independent storefront for Windows software. Direct downloads, no account and
              no trackers.
            </p>
            <p className="eyebrow mt-6">Independent software</p>
          </div>

          <FooterColumn
            title="Store"
            links={[
              { label: 'Home', to: '/' },
              { label: 'All apps', to: '/apps' },
              { label: 'Coming soon', to: '/apps?status=coming-soon' },
              { label: 'Downloads', to: '/downloads' },
            ]}
          />
          <FooterColumn
            title="Apps"
            links={[
              ...publishedApps.map((app) => ({ label: app.name, to: `/apps/${app.slug}` })),
              ...upcomingApps.map((app) => ({ label: app.name, to: `/apps/${app.slug}` })),
            ]}
          />
          <FooterColumn
            title="Information"
            links={[
              { label: 'About the store', to: '/about' },
              { label: 'System requirements', to: '/apps/nexamart-pos#requirements' },
              { label: 'Install guide', to: '/downloads#install' },
              { label: 'Project report', to: '/downloads' },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted">
            © 2026 Nexa Store. Apps are published by their developer.
          </p>
          <div className="flex items-center gap-4 text-[12px] text-muted">
            <span>Windows 10 and 11</span>
            <a
              href="https://github.com/ogc16"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-ink"
            >
              <Github size={14} />
              Source
              <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; to: string }[];
}) {
  return (
    <div>
      <h3 className="eyebrow mb-3">{title}</h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={`${link.to}-${link.label}`}>
            <Link
              to={link.to}
              className="text-[13px] text-muted transition-colors hover:text-ink hover:underline hover:underline-offset-4"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
