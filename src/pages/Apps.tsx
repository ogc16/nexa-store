import { useMemo, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LayoutGrid, Search, SlidersHorizontal, X } from 'lucide-react';
import { apps, categories, platformGroups, type PlatformGroup } from '../data/apps';
import { AppCard } from '../components/AppCard';

const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'name', label: 'Name A to Z' },
  { id: 'newest', label: 'Newest' },
] as const;

export function Apps() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? '';
  const status = params.get('status') ?? '';
  const platform = params.get('platform') ?? '';
  const sort = (params.get('sort') as (typeof sorts)[number]['id']) ?? 'featured';
  const query = params.get('q') ?? '';

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    let result = [...apps];
    if (category) result = result.filter((app) => app.categories.includes(category));
    if (status) result = result.filter((app) => app.status === status);
    if (platform) result = result.filter((app) => app.platforms.includes(platform as PlatformGroup));
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      result = result.filter((app) =>
        [app.name, app.tagline, app.summary, app.category, app.platform, ...app.categories, ...app.platforms]
          .join(' ')
          .toLowerCase()
          .includes(q),
      );
    }
    if (sort === 'name') result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'newest')
      result.sort((a, b) => Number(b.status === 'published') - Number(a.status === 'published'));
    if (sort === 'featured')
      result.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false));
    return result;
  }, [category, status, platform, query, sort]);

  const activeFilters = [category, status, platform, query].filter(Boolean).length;
  const visibleGroups = platform
    ? ([platform] as PlatformGroup[])
    : platformGroups.filter((group) => filtered.some((app) => app.platforms.includes(group)));

  return (
    <div className="shell py-10 lg:py-14">
      <div className="max-w-[720px]">
        <p className="eyebrow">Catalogue</p>
        <h1 className="display mt-3 text-[42px] sm:text-[56px]">Apps</h1>
        <p className="mt-4 max-w-[56ch] text-[14.5px] leading-relaxed text-muted">
          Desktop and phone apps, built by the same developer. The catalogue stays small and the
          support stays direct.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[210px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center justify-between lg:block">
            <h2 className="eyebrow flex items-center gap-2">
              <SlidersHorizontal size={13} />
              Filter
            </h2>
            {activeFilters > 0 && (
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
                className="inline-flex items-center gap-1 text-[11.5px] font-medium text-accent lg:mt-2"
              >
                <X size={12} />
                Clear all
              </button>
            )}
          </div>

          <div className="-mx-1 mt-4 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar lg:mx-0 lg:flex-col lg:overflow-visible">
            <FilterButton active={!category} onClick={() => update('category', '')}>
              All categories
            </FilterButton>
            {categories.map((item) => (
              <FilterButton
                key={item}
                active={category === item}
                onClick={() => update('category', category === item ? '' : item)}
              >
                {item}
              </FilterButton>
            ))}
          </div>

          <div className="mt-5 border-t border-line pt-4 lg:mt-6 lg:pt-5">
            <h3 className="eyebrow mb-3 hidden lg:block">Platform</h3>
            <div className="-mx-1 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar lg:mx-0 lg:flex-col lg:overflow-visible">
              <FilterButton active={!platform} onClick={() => update('platform', '')}>
                All platforms
              </FilterButton>
              {platformGroups.map((item) => (
                <FilterButton
                  key={item}
                  active={platform === item}
                  onClick={() => update('platform', platform === item ? '' : item)}
                >
                  {item}
                </FilterButton>
              ))}
            </div>
          </div>

          <div className="mt-6 hidden border-t border-line pt-5 lg:block">
            <h3 className="eyebrow mb-3">Availability</h3>
            <div className="flex flex-col gap-1.5">
              <FilterButton active={!status} onClick={() => update('status', '')}>
                Everything
              </FilterButton>
              <FilterButton
                active={status === 'published'}
                onClick={() => update('status', status === 'published' ? '' : 'published')}
              >
                Available now
              </FilterButton>
              <FilterButton
                active={status === 'coming-soon'}
                onClick={() => update('status', status === 'coming-soon' ? '' : 'coming-soon')}
              >
                Coming soon
              </FilterButton>
            </div>
          </div>

          <div className="mt-6 hidden rounded-lg border border-line bg-surface p-4 lg:block">
            <p className="text-[12px] font-semibold">Need help installing?</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
              Every build ships with a short install guide and a checksum.
            </p>
            <Link to="/downloads#install" className="mt-2 inline-block text-[11.5px] font-medium text-accent link-underline">
              Read the guide
            </Link>
          </div>
        </aside>

        <div>
          <div className="flex flex-col gap-3 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-[13px] text-muted">
              <LayoutGrid size={15} />
              <span>
                <span className="font-semibold text-ink">{filtered.length}</span>{' '}
                {filtered.length === 1 ? 'app' : 'apps'}
              </span>
              {platform && <span className="tag ml-1">{platform}</span>}
              {status && (
                <span className="tag ml-1">
                  {status === 'coming-soon' ? 'Coming soon' : 'Available now'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search
                  size={14}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  value={query}
                  onChange={(event) => update('q', event.target.value)}
                  placeholder="Filter apps"
                  aria-label="Filter apps"
                  className="h-9 w-[190px] rounded-md border border-line bg-surface pl-8 pr-3 text-[12.5px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
                />
              </div>
              <label className="sr-only" htmlFor="sort">
                Sort apps
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(event) => update('sort', event.target.value)}
                className="h-9 rounded-md border border-line bg-surface px-2.5 text-[12.5px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
              >
                {sorts.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-6 space-y-10">
              {visibleGroups.map((group) => {
                const groupApps = filtered.filter((app) => app.platforms.includes(group));
                if (groupApps.length === 0) return null;
                return (
                  <section key={group} aria-labelledby={`platform-${group}`}>
                    <div className="mb-4 flex items-center gap-3">
                      <h2 id={`platform-${group}`} className="text-[18px] font-semibold tracking-[-0.02em]">
                        {group}
                      </h2>
                      <span className="text-[12px] text-muted">
                        {groupApps.length} {groupApps.length === 1 ? 'app' : 'apps'}
                      </span>
                      <div className="h-px flex-1 bg-line" />
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                      {groupApps.map((app) => (
                        <AppCard key={`${group}-${app.slug}`} app={app} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : (
            <div className="mt-10 rounded-xl border border-dashed border-line bg-surface px-6 py-16 text-center">
              <p className="text-[16px] font-semibold">Nothing matches those filters</p>
              <p className="mx-auto mt-2 max-w-[36ch] text-[13px] text-muted">
                Clear a filter or search for something broader, like “POS” or “Windows”.
              </p>
              <button
                type="button"
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
                className="btn btn-ghost mt-5"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-md px-3 py-2 text-left text-[12.5px] font-medium transition-colors ${
        active
          ? 'bg-accent-soft text-accent'
          : 'text-muted hover:bg-surface-2 hover:text-ink'
      }`}
    >
      {children}
    </button>
  );
}
