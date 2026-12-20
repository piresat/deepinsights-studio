import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../consts';

export type Insight = CollectionEntry<'insights'>;

/** Collection ids look like "en/my-post" — split them back apart. */
export function parseId(id: string): { lang: Lang; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Lang, slug: rest.join('/') };
}

export async function getInsights(lang: Lang): Promise<Insight[]> {
  const all = await getCollection('insights', ({ data, id }) =>
    !data.draft && parseId(id).lang === lang,
  );
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Find the same article in the other language, matched by `key`. */
export async function getTranslation(key: string, lang: Lang): Promise<Insight | undefined> {
  const all = await getCollection('insights');
  return all.find((e) => e.data.key === key && parseId(e.id).lang === lang && !e.data.draft);
}

export function formatDate(d: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  }).format(d);
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}
