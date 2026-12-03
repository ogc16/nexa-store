import { Star } from 'lucide-react';

type RatingStarsProps = {
  value: number | null;
  count?: number;
  size?: number;
  showCount?: boolean;
};

export function RatingStars({ value, count = 0, size = 14, showCount = true }: RatingStarsProps) {
  if (value === null) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
        <span className="inline-flex gap-0.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={size} strokeWidth={1.6} className="text-line" />
          ))}
        </span>
        <span>New</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
      <span className="inline-flex gap-0.5" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            size={size}
            strokeWidth={1.6}
            className={i < Math.round(value) ? 'fill-gold text-gold' : 'text-line'}
          />
        ))}
      </span>
      <span>
        {value.toFixed(1)}
        {showCount ? ` (${count})` : ''}
      </span>
    </span>
  );
}
