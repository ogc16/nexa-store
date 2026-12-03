import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { platformGroups, publishedApps } from '../data/apps';
import { StoreLogo } from './AppIcon';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr] lg:gap-16">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Nexa Store home">
              <StoreLogo className="h-9 w-9" />
              <span className="text-[18px] font-semibold tracking-[-0.02em]">
                Nexa<span className="text-muted"> Store</span>
              </span>
            </Link>
            <p className="mt-4 max-w-[36ch] text-[13px] leading-relaxed text-muted">
              Store for my desktop and mobile applications. Direct downloads, clear details, and no
              account required.
            </p>
            <a
              href="https://github.com/ogc16"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
            >
              <Github size={14} />
              github.com/ogc16
              <ArrowUpRight size={12} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <FooterColumn
              title="Store"
              links={[
                { label: 'Home', to: '/' },
                { label: 'All apps', to: '/apps' },
                { label: 'Downloads', to: '/downloads' },
                { label: 'Search', to: '/search' },
              ]}
            />

            <FooterColumn
              title="Platforms"
              links={platformGroups.map((platform) => ({
                label: platform,
                to: `/apps?platform=${encodeURIComponent(platform)}`,
              }))}
            />

            <FooterColumn
              title="Published apps"
              links={[
                ...publishedApps.map((app) => ({ label: app.name, to: `/apps/${app.slug}` })),
                { label: 'Coming soon', to: '/apps?status=coming-soon' },
              ]}
            />

            <FooterColumn
              title="Support"
              links={[
                { label: 'About', to: '/about' },
                { label: 'Install guide', to: '/downloads#install' },
                { label: 'Verify downloads', to: '/downloads#verify' },
              ]}
            />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Nexa Store. Built and published by an independent developer.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Desktop and mobile</span>
            <span>Direct downloads</span>
            <span>No account required</span>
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
      <ul className="space-y-2.5">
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
