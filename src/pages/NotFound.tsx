import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { apps } from '../data/apps';
import { AppCard } from '../components/AppCard';

export function NotFound() {
  return (
    <div className="shell py-20">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 max-w-[16ch] text-[44px] sm:text-[58px]">
        This aisle is <span className="editorial text-accent">empty.</span>
      </h1>
      <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-muted">
        The page you asked for is not on the shelf. The catalogue below is the short version of
        everything that is.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Link to="/" className="btn btn-primary">
          <ArrowLeft size={15} />
          Back to the store
        </Link>
        <Link to="/apps" className="btn btn-ghost">
          Browse all apps
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <AppCard key={app.slug} app={app} />
        ))}
      </div>
    </div>
  );
}
