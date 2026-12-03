import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search as SearchIcon, X } from 'lucide-react';
import { apps, categories } from '../data/apps';
import { AppCard } from '../components/AppCard';

export function Search() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const [draft, setDraft] = useState(query);

  useEffect(() => {
    setDraft(query);
  }, [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return apps.filter((app) =>
      [app.name, app.tagline, app.summary, app.description.join(' '), app.category, app.platform, ...app.categories]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const run = (value: string) => {
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('q', value.trim());
    else next.delete('q');
    setParams(next);
    setDraft(value);
  };

  return (
    <div className="shell py-10 lg:py-14">
      <p className="eyebrow">Search</p>
      <h1 className="display mt-3 text-[38px] sm:text-[50px]">
        {query ? (
          <>
            Results for <span className="editorial text-accent">“{query}”</span>
          </>
        ) : (
          'Find an app.'
        )}
      </h1>

      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          run(draft);
        }}
        className="mt-6 flex max-w-[640px] items-center gap-2"
      >
        <div className="relative flex-1">
          <SearchIcon
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="App name, category or feature"
            aria-label="Search apps"
            autoFocus
            className="h-12 w-full rounded-lg border border-line bg-surface pl-10 pr-10 text-[14px] focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15"
          />
          {draft && (
            <button
              type="button"
              onClick={() => {
                setDraft('');
                run('');
              }}
              className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-surface-2 hover:text-ink"
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>
        <button type="submit" className="btn btn-primary h-12 px-5 text-[14px]">
          Search
        </button>
      </form>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-muted">Try</span>
        {['POS', 'inventory', 'offline', 'sports', 'jobs'].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => run(term)}
            className="tag transition-colors hover:border-accent/40 hover:text-accent"
          >
            {term}
          </button>
        ))}
      </div>

      {query ? (
        <div className="mt-10">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <p className="text-[13px] text-muted">
              <span className="font-semibold text-ink">{results.length}</span>{' '}
              {results.length === 1 ? 'result' : 'results'}
            </p>
            <Link to="/apps" className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-muted hover:text-ink">
              Browse all apps
              <ArrowRight size={13} />
            </Link>
          </div>

          {results.length > 0 ? (
            <div className="mt-5 grid max-w-[900px] gap-3">
              {results.map((app) => (
                <AppCard key={app.slug} app={app} variant="row" />
              ))}
            </div>
          ) : (
            <div className="mt-8 max-w-[620px] rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-center">
              <p className="text-[16px] font-semibold">No app matches “{query}”</p>
              <p className="mx-auto mt-2 max-w-[40ch] text-[13px] leading-relaxed text-muted">
                The catalogue is deliberately small. Browse by category instead, or clear the query.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {categories.slice(0, 4).map((category) => (
                  <Link
                    key={category}
                    to={`/apps?category=${encodeURIComponent(category)}`}
                    className="tag hover:border-accent/40 hover:text-accent"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}
