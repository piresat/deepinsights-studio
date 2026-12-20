import type { APIRoute } from 'astro';
import { SITE_URL, SITE_NAME, LOCALES, TEAM, FOUNDER_ID } from '../consts';
import { insightPath } from '../i18n/routes';
import { getInsights, parseId, isoDate } from '../lib/insights';

/* llms-full.txt — every article, in full, as plain markdown.
   An assistant that wants to quote us accurately should not have to
   reconstruct our prose out of HTML. */

/** Fixed 69-column rule, so the two language bands line up in a terminal. */
const band = (label: string) =>
  `${'='.repeat(30)} ${label} ${'='.repeat(Math.max(1, 37 - label.length))}`;

const LABEL: Record<string, string> = { en: 'ENGLISH', tr: 'T\u00dcRK\u00c7E' };

export const GET: APIRoute = async () => {
  const founder = TEAM.find((m) => m.id === FOUNDER_ID)!;
  const out: string[] = [];
  const L = (s = '') => out.push(s);

  L(`# ${SITE_NAME} — full text`);
  L();
  L(`Every published article, in full. Canonical site: ${SITE_URL}`);
  L(`Generated: ${new Date().toISOString().slice(0, 10)}`);
  L();

  for (const lang of LOCALES) {
    L(band(LABEL[lang]));
    L();
    const posts = await getInsights(lang);
    for (const p of posts) {
      const slug = parseId(p.id).slug;
      L(`# ${p.data.title}`);
      L();
      L(`Source: ${SITE_URL}${insightPath(slug, lang)}`);
      L(`Published: ${isoDate(p.data.date)}`);
      if (p.data.updated) L(`Updated: ${isoDate(p.data.updated)}`);
      L(`Author: ${founder.name}`);
      L(`Category: ${p.data.category}`);
      L(`Tags: ${p.data.tags.join(', ')}`);
      L();
      L(`> ${p.data.excerpt}`);
      L();
      L(p.body?.trim() ?? '');
      L();
      L('---');
      L();
    }
  }

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
