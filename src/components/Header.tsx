import { useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { apps } from '../data/apps';
import { AppIcon, StoreLogo } from './AppIcon';
import { useTheme } from '../lib/useTheme';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Apps', to: '/apps' },
  { label: 'Coming soon', to: '/apps?status=coming-soon' },
  { label: 'Downloads', to: '/downloads' },
];

export function Header() {
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname, search } = useLocation();

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to.includes('status=coming-soon')) {
      return pathname === '/apps' && search.includes('status=coming-soon');
    }
    if (to === '/apps') {
      return pathname.startsWith('/apps') && !search.includes('status=coming-soon');
    }
    return pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/85 backdrop-blur-xl dark:bg-canvas/40 dark:border-white/10">
      <div className="shell flex h-16 items-center gap-3">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 rounded-md"
          aria-label="Nexa Store home"
          onClick={() => setMenuOpen(false)}
        >
          <StoreLogo className="h-8 w-8" />
          <span className="hidden text-[17px] font-semibold tracking-[-0.02em] sm:block">
            Nexa<span className="text-muted"> Store</span>
          </span>
        </Link>

        <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              aria-current={isActive(item.to) ? 'page' : undefined}
              className={`rounded-md px-3 py-2 text-[13.5px] font-medium transition-colors ${
                isActive(item.to)
                  ? 'bg-accent-soft text-accent'
                  : 'text-muted hover:bg-surface-2 hover:text-ink'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden w-[260px] md:block">
            <SearchBox />
          </div>
          <button
            type="button"
            onClick={toggle}
            className="btn btn-quiet h-9 w-9 p-0"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <Link to="/downloads" className="btn btn-primary hidden h-9 px-4 sm:inline-flex">
            Get the app
            <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="btn btn-quiet h-9 w-9 p-0 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav" className="border-t border-line bg-canvas lg:hidden">
          <div className="shell space-y-3 py-4">
            <SearchBox onNavigate={() => setMenuOpen(false)} />
            <nav className="grid gap-1" aria-label="Mobile">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    isActive(item.to)
                      ? 'bg-accent-soft text-accent'
                      : 'text-ink hover:bg-surface-2'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                if (window.location.pathname !== '/') navigate('/');
              }}
              className="btn btn-ghost w-full"
            >
              Browse the store
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export function SearchBox({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const boxRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return apps
      .filter((app) =>
        [app.name, app.tagline, app.category, app.platform, ...app.categories]
          .join(' ')
          .toLowerCase()
          .includes(q),
      )
      .slice(0, 5);
  }, [query]);

  const submit = (value: string) => {
    const q = value.trim();
    if (!q) return;
    setOpen(false);
    onNavigate?.();
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div
      ref={boxRef}
      className="relative"
      onBlur={(event) => {
        if (!boxRef.current?.contains(event.relatedTarget as Node)) setOpen(false);
      }}
    >
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          submit(query);
        }}
      >
        <label className="sr-only" htmlFor="store-search">
          Search apps
        </label>
        <div className="relative">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="store-search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setOpen(false);
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                setActive((i) => Math.min(i + 1, matches.length - 1));
              }
              if (event.key === 'ArrowUp') {
                event.preventDefault();
                setActive((i) => Math.max(i - 1, 0));
              }
              if (event.key === 'Enter' && open && matches[active]) {
                event.preventDefault();
                setOpen(false);
                onNavigate?.();
                navigate(`/apps/${matches[active].slug}`);
              }
            }}
            placeholder="Search apps"
            autoComplete="off"
            className="h-9 w-full rounded-md border border-line bg-surface pl-9 pr-3 text-[13.5px] text-ink placeholder:text-muted focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
        </div>
      </form>

      {open && query.trim() && (
        <div className="absolute right-0 top-11 z-50 w-[min(360px,calc(100vw-40px))] overflow-hidden rounded-xl border border-line bg-elevated shadow-pop animate-scale-in">
          {matches.length > 0 ? (
            <ul className="py-1.5">
              {matches.map((app, index) => (
                <li key={app.slug}>
                  <Link
                    to={`/apps/${app.slug}`}
                    onClick={() => {
                      setOpen(false);
                      setQuery('');
                      onNavigate?.();
                    }}
                    onMouseEnter={() => setActive(index)}
                    className={`flex items-center gap-3 px-3 py-2.5 ${
                      index === active ? 'bg-surface-2' : ''
                    }`}
                  >
                    <AppIconMini app={app} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-semibold">{app.name}</span>
                      <span className="block truncate text-[12px] text-muted">
                        {app.category} · {app.platform}
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-muted">
                      {app.status === 'coming-soon' ? 'Soon' : 'Free'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-6 text-center">
              <p className="text-sm font-medium">No apps match “{query.trim()}”</p>
              <p className="mt-1 text-[12.5px] text-muted">
                Try “POS”, “inventory”, “sports” or “jobs”.
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => submit(query)}
            className="flex w-full items-center justify-between border-t border-line px-4 py-2.5 text-left text-[12.5px] font-medium text-muted hover:bg-surface-2 hover:text-ink"
          >
            Search all results
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function AppIconMini({ app }: { app: { icon: string } }) {
  return <AppIcon name={app.icon} className="h-8 w-8 shrink-0" />;
}
