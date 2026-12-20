import type { APIRoute } from 'astro';
import { SITE_URL, LOCALES, type Lang } from '../consts';
import { ROUTES, type RouteKey, path } from '../i18n/routes';
import { getInsights, getTranslation, parseId } from '../lib/insights';
import { CASES } from '../i18n/cases';

/* Hand-rolled because the sitemap integration pairs languages by matching
   path shape — and our Turkish URLs are localised (/tr/hakkimizda, not
   /tr/about), so it silently emitted pages with no hreflang alternates.
   Here the pairing comes from the route map and the article `key`. */

interface Entry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: string;
  alternates: Partial<Record<Lang, string>>;
}

const abs = (p: string) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`);
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const today = new Date().toISOString().slice(0, 10);
  const entries: Entry[] = [];

  const meta: Record<RouteKey, { freq: string; prio: string }> = {
    home:     { freq: 'weekly',  prio: '1.0' },
    services: { freq: 'monthly', prio: '0.9' },
    contact:  { freq: 'monthly', prio: '0.9' },
    cases:    { freq: 'monthly', prio: '0.9' },
    about:    { freq: 'monthly', prio: '0.8' },
    insights: { freq: 'weekly',  prio: '0.8' },
  };

  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    const alternates: Partial<Record<Lang, string>> = {};
    for (const l of LOCALES) alternates[l] = path(key, l);
    for (const l of LOCALES) {
      entries.push({
        loc: abs(path(key, l)),
        lastmod: today,
        changefreq: meta[key].freq,
        priority: meta[key].prio,
        alternates,
      });
    }
  }

  // case studies: one entry per language, paired by slug
  for (const study of CASES) {
    const alternates: Partial<Record<Lang, string>> = {};
    for (const l of LOCALES) alternates[l] = `${path('cases', l)}/${study.slug}`;
    for (const l of LOCALES) {
      entries.push({
        loc: abs(`${path('cases', l)}/${study.slug}`),
        lastmod: today,
        changefreq: 'monthly',
        priority: '0.8',
        alternates,
      });
    }
  }

  for (const l of LOCALES) {
    const posts = await getInsights(l);
    for (const p of posts) {
      const slug = parseId(p.id).slug;
      const alternates: Partial<Record<Lang, string>> = {
        [l]: `${path('insights', l)}/${slug}`,
      };
      for (const other of LOCALES) {
        if (other === l) continue;
        const t = await getTranslation(p.data.key, other);
        if (t) alternates[other] = `${path('insights', other)}/${parseId(t.id).slug}`;
      }
      entries.push({
        loc: abs(`${path('insights', l)}/${slug}`),
        lastmod: (p.data.updated ?? p.data.date).toISOString().slice(0, 10),
        changefreq: 'monthly',
        priority: '0.7',
        alternates,
      });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map((e) => {
    const alts = (Object.entries(e.alternates) as [Lang, string][])
      .map((pair) => `    <xhtml:link rel="alternate" hreflang="${pair[0]}" href="${esc(abs(pair[1]))}"/>`)
      .join('\n');
    const xdef = e.alternates.en
      ? `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(e.alternates.en))}"/>`
      : '';
    return `  <url>
    <loc>${esc(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
${alts}${xdef}
  </url>`;
  })
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
