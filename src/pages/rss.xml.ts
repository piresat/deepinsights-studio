import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE_NAME, SITE_URL } from '../consts';
import { content } from '../i18n/pages';
import { getInsights, parseId } from '../lib/insights';
import { path } from '../i18n/routes';

export async function GET(_ctx: APIContext) {
  const posts = await getInsights('en');
  return rss({
    title: `${SITE_NAME} — Insights`,
    description: content.en.insights.meta.description,
    site: SITE_URL,
    trailingSlash: false,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.excerpt,
      pubDate: p.data.date,
      categories: [p.data.category, ...p.data.tags],
      link: `${path('insights', 'en')}/${parseId(p.id).slug}`,
    })),
    customData: '<language>en</language>',
  });
}
