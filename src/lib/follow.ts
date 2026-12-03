const FOLLOW_KEY = 'nexa-store-following';

export function isFollowing(slug: string) {
  try {
    const raw = window.localStorage.getItem(FOLLOW_KEY);
    return raw ? (JSON.parse(raw) as string[]).includes(slug) : false;
  } catch {
    return false;
  }
}

export function toggleFollow(slug: string) {
  try {
    const raw = window.localStorage.getItem(FOLLOW_KEY);
    const current = raw ? (JSON.parse(raw) as string[]) : [];
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    window.localStorage.setItem(FOLLOW_KEY, JSON.stringify(next));
    return next.includes(slug);
  } catch {
    return false;
  }
}
