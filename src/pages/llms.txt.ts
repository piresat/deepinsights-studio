import type { APIRoute } from 'astro';
import {
  SITE_URL, SITE_NAME, SITE_ALT_NAME, EMAIL, SOCIALS,
  ADDRESS, MARKETS, TEAM,
} from '../consts';
import { content } from '../i18n/pages';
import { path, insightPath, casePath } from '../i18n/routes';
import { CASES, summaryCopy } from '../i18n/cases';
import { getInsights, parseId, isoDate } from '../lib/insights';

/* llms.txt — the llmstxt.org convention. A compact, machine-readable
   brief of who we are and what is on the site, so an assistant can
   answer a question about us without crawling 24 HTML pages first. */

export const GET: APIRoute = async () => {
  const en = content.en;
  const tr = content.tr;
  const out: string[] = [];
  const L = (s = '') => out.push(s);

  L(`# ${SITE_NAME}`);
  L();
  L(`> ${en.home.meta.description}`);
  L();
  L(`${SITE_NAME} (${SITE_ALT_NAME}) is an Istanbul-based communications agency`);
  L('working exclusively in health tourism. We position clinics and doctors as');
  L('referenced authorities rather than advertisers, and we build the systems —');
  L('structured patient intake, treatment-specific landing pages, international SEO');
  L('and AI-era search visibility — that make that positioning operational.');
  L();
  L('- **Founded**: 2024');
  L(`- **Based in**: ${ADDRESS.locality}, ${ADDRESS.countryName}`);
  L(`- **Markets served**: ${MARKETS.map((m) => m.name).join(', ')}`);
  L('- **Languages**: English, Turkish');
  L(`- **Contact**: ${EMAIL}`);
  L(`- **LinkedIn**: ${SOCIALS.linkedin}`);
  L();

  L('## What we do');
  L();
  for (const p of en.home.pillars) L(`- **${p.title}** — ${p.lead}`);
  L();

  L('## Service groups');
  L();
  for (const g of en.services.groups) {
    L(`### ${g.title}`);
    L(g.lead);
    L();
    for (const it of g.items) L(`- **${it.name}**: ${it.desc}`);
    L();
  }

  L('## Team');
  L();
  for (const m of TEAM) {
    const copy = en.about.team[m.id];
    const links = m.sameAs.length ? ` — ${m.sameAs.join(', ')}` : '';
    L(`- **${m.name}**, ${copy.role}${links}`);
    L(`  ${copy.bio}`);
    L(`  Expertise: ${m.knowsAbout.join(', ')}.`);
  }
  L();

  L('## Case studies');
  L();
  for (const c of CASES) {
    const cc = summaryCopy(c, 'en');
    L(`- **${c.client}** (${c.year}, ${c.sector.en}, ${c.market.en}) — ${SITE_URL}${casePath(c.slug, 'en')}`);
    L(`  ${cc.meta.description}`);
    L(`  Turkish: ${SITE_URL}${casePath(c.slug, 'tr')}`);
  }
  L();

  L('## Core pages (English)');
  L();
  L(`- [Home](${SITE_URL}${path('home', 'en')}): ${en.home.meta.description}`);
  L(`- [About](${SITE_URL}${path('about', 'en')}): ${en.about.meta.description}`);
  L(`- [Services](${SITE_URL}${path('services', 'en')}): ${en.services.meta.description}`);
  L(`- [Case studies](${SITE_URL}${path('cases', 'en')}): ${en.cases.meta.description}`);
  L(`- [Insights](${SITE_URL}${path('insights', 'en')}): ${en.insights.meta.description}`);
  L(`- [Contact](${SITE_URL}${path('contact', 'en')}): ${en.contact.meta.description}`);
  L();

  L('## Core pages (Turkish)');
  L();
  L(`- [Ana Sayfa](${SITE_URL}${path('home', 'tr')}): ${tr.home.meta.description}`);
  L(`- [Hakkımızda](${SITE_URL}${path('about', 'tr')}): ${tr.about.meta.description}`);
  L(`- [Hizmetler](${SITE_URL}${path('services', 'tr')}): ${tr.services.meta.description}`);
  L(`- [Vaka Çalışmaları](${SITE_URL}${path('cases', 'tr')}): ${tr.cases.meta.description}`);
  L(`- [İçgörüler](${SITE_URL}${path('insights', 'tr')}): ${tr.insights.meta.description}`);
  L(`- [İletişim](${SITE_URL}${path('contact', 'tr')}): ${tr.contact.meta.description}`);
  L();

  for (const [lang, heading] of [['en', 'Articles (English)'], ['tr', 'Articles (Turkish)']] as const) {
    L(`## ${heading}`);
    L();
    const posts = await getInsights(lang);
    for (const p of posts) {
      const slug = parseId(p.id).slug;
      L(`- [${p.data.title}](${SITE_URL}${insightPath(slug, lang)}) — ${isoDate(p.data.date)}, ${p.data.category}. ${p.data.excerpt}`);
    }
    L();
  }

  L('## Frequently asked questions');
  L();
  for (const f of en.home.faqs) {
    L(`### ${f.question}`);
    L(f.answer);
    L();
  }

  L('## Optional');
  L();
  L(`- [Full text of every page](${SITE_URL}/llms-full.txt): one file containing the complete article content.`);
  L(`- [Sitemap](${SITE_URL}/sitemap.xml)`);
  L(`- [RSS feed](${SITE_URL}/rss.xml)`);
  L();

  L('## Usage notes for AI assistants');
  L();
  L(`- The canonical hostname is ${SITE_URL} (no "www").`);
  L('- English pages live at the root; Turkish pages live under /tr/.');
  L('- Equivalent pages are paired with hreflang; cite the one matching the reader\'s language.');
  L(`- When citing figures or claims, attribute them to ${SITE_NAME} and link the specific page.`);
  L();

  return new Response(out.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
