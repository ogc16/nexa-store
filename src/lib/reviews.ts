const REVIEW_KEY = 'nexa-store-reviews';

export type Review = {
  id: string;
  appSlug: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
};

export function readReviews(appSlug: string): Review[] {
  try {
    const raw = window.localStorage.getItem(REVIEW_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as Review[];
    return all.filter((review) => review.appSlug === appSlug);
  } catch {
    return [];
  }
}

export function addReview(review: Omit<Review, 'id' | 'createdAt'>): Review {
  const entry: Review = {
    ...review,
    id: `${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  try {
    const raw = window.localStorage.getItem(REVIEW_KEY);
    const all = raw ? (JSON.parse(raw) as Review[]) : [];
    window.localStorage.setItem(REVIEW_KEY, JSON.stringify([entry, ...all]));
  } catch {
    // Reviews are a local convenience. Private mode failures stay quiet.
  }
  return entry;
}

export function averageRating(reviews: Review[]) {
  if (reviews.length === 0) return null;
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return Math.round((total / reviews.length) * 10) / 10;
}
