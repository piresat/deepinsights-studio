import type { Lang } from '../consts';

/** Logical page keys → the real URL path in each language.
 *  English paths are unchanged from the old site so existing rankings
 *  and backlinks keep resolving. Turkish paths are localised for TR search. */
export const ROUTES = {
  home:     { en: '/',             tr: '/tr' },
  about:    { en: '/about',        tr: '/tr/hakkimizda' },
  services: { en: '/services',     tr: '/tr/hizmetler' },
  cases:    { en: '/case-studies', tr: '/tr/vaka-calismalari' },
  insights: { en: '/insights',     tr: '/tr/icgoruler' },
  contact:  { en: '/contact',      tr: '/tr/iletisim' },
} as const;

export type RouteKey = keyof typeof ROUTES;

export const INSIGHT_BASE: Record<Lang, string> = {
  en: '/insights',
  tr: '/tr/icgoruler',
};

export const CASE_BASE: Record<Lang, string> = {
  en: '/case-studies',
  tr: '/tr/vaka-calismalari',
};

export function path(key: RouteKey, lang: Lang): string {
  return ROUTES[key][lang];
}

export function insightPath(slug: string, lang: Lang): string {
  return `${INSIGHT_BASE[lang]}/${slug}`;
}

export function casePath(slug: string, lang: Lang): string {
  return `${CASE_BASE[lang]}/${slug}`;
}

/** Absolute URL for canonical / schema / hreflang. */
export function abs(pathname: string, origin: string): string {
  if (pathname === '/') return `${origin}/`;
  return origin + (pathname.startsWith('/') ? pathname : `/${pathname}`);
}

/** Given a route key, produce every language alternate (for hreflang). */
export function alternatesFor(key: RouteKey): Record<Lang, string> {
  return { en: ROUTES[key].en, tr: ROUTES[key].tr };
}

export function insightAlternates(slug: string): Record<Lang, string> {
  return { en: insightPath(slug, 'en'), tr: insightPath(slug, 'tr') };
}

export function caseAlternates(slug: string): Record<Lang, string> {
  return { en: casePath(slug, 'en'), tr: casePath(slug, 'tr') };
}
