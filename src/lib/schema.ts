import {
  SITE_URL, SITE_NAME, SITE_ALT_NAME, EMAIL, ADDRESS, SOCIALS,
  TEAM, FOUNDER_ID, MARKETS, type Lang,
} from '../consts';
import { content } from '../i18n/pages';

/* ====================================================================
   One connected @graph per page.

   Every node has a stable @id and references the others by @id, so
   Google and LLM crawlers resolve a single entity for the agency, a
   single entity per person, and can attribute each page to them.
   This is the part the previous site was missing: it emitted five
   separate, unlinked JSON-LD blobs.
   ==================================================================== */

const ORG_ID      = `${SITE_URL}/#organization`;
const WEBSITE_ID  = `${SITE_URL}/#website`;
const LOGO_ID     = `${SITE_URL}/#logo`;
const personId = (id: string) => `${SITE_URL}/#person-${id}`;

type Node = Record<string, unknown>;

const abs = (p: string) => (p.startsWith('http') ? p : SITE_URL + (p.startsWith('/') ? p : `/${p}`));

function logoNode(): Node {
  return {
    '@type': 'ImageObject',
    '@id': LOGO_ID,
    url: abs('/logos/logo-dark@2x.png'),
    contentUrl: abs('/logos/logo-dark@2x.png'),
    width: 400,
    height: 120,
    caption: SITE_NAME,
  };
}

/** The agency. ProfessionalService is a subtype of LocalBusiness and of
 *  Organization, so one node can legitimately carry all three roles. */
function organizationNode(lang: Lang): Node {
  const desc = content[lang].home.meta.description;
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE_NAME,
    alternateName: SITE_ALT_NAME,
    legalName: SITE_ALT_NAME,
    url: `${SITE_URL}/`,
    logo: { '@id': LOGO_ID },
    image: { '@id': LOGO_ID },
    description: desc,
    slogan: lang === 'tr' ? 'Görünürlük geçicidir. Otorite birikir.' : 'Visibility is temporary. Authority compounds.',
    foundingDate: '2024',
    founder: { '@id': personId(FOUNDER_ID) },
    employee: TEAM.map((m) => ({ '@id': personId(m.id) })),
    knowsLanguage: ['en', 'tr'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: ADDRESS.locality,
      addressCountry: ADDRESS.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: ADDRESS.lat, longitude: ADDRESS.lon },
    // Real, named markets beat a vague "Global" GeoCircle.
    areaServed: MARKETS.map((m) => ({ '@type': 'Country', name: m.name, identifier: m.code })),
    serviceArea: { '@type': 'GeoShape', description: 'Worldwide, with dedicated practices for Türkiye, the United Kingdom and the United States' },
    priceRange: '$$$',
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    }],
    contactPoint: [{
      '@type': 'ContactPoint',
      email: EMAIL,
      contactType: 'sales',
      availableLanguage: ['English', 'Turkish'],
      areaServed: MARKETS.map((m) => m.code),
    }],
    email: EMAIL,
    sameAs: [SOCIALS.linkedin, SOCIALS.instagram],
    knowsAbout: [
      'Health Tourism Marketing',
      'Medical Tourism Communications',
      'Authority PR for Doctors',
      'International SEO',
      'Patient Acquisition',
      'Digital Patient Intake Systems',
      'Generative Engine Optimisation',
    ],
  };
}

function websiteNode(lang: Lang): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: content[lang].home.meta.description,
    publisher: { '@id': ORG_ID },
    inLanguage: ['en', 'tr'],
  };
}

/** One Person node per team member — this is what makes a named
 *  individual resolvable as an entity rather than a line of text. */
export function personNode(memberId: string, lang: Lang): Node | null {
  const m = TEAM.find((x) => x.id === memberId);
  if (!m) return null;
  const c = content[lang].about.team[memberId];
  const node: Node = {
    '@type': 'Person',
    '@id': personId(m.id),
    name: m.name,
    jobTitle: c?.role,
    description: c?.bio,
    image: {
      '@type': 'ImageObject',
      url: abs(m.photo),
      caption: `${m.name} — ${c?.role ?? ''}`.trim(),
    },
    worksFor: { '@id': ORG_ID },
    affiliation: { '@id': ORG_ID },
    knowsAbout: m.knowsAbout,
    knowsLanguage: ['en', 'tr'],
    url: `${SITE_URL}${lang === 'tr' ? '/tr/hakkimizda' : '/about'}#${m.id}`,
    mainEntityOfPage: `${SITE_URL}${lang === 'tr' ? '/tr/hakkimizda' : '/about'}#${m.id}`,
  };
  if (m.sameAs.length) node.sameAs = m.sameAs;
  if (m.email) node.email = m.email;
  if (m.id === FOUNDER_ID) {
    node.alumniOf = [
      { '@type': 'EducationalOrganization', name: 'Business Administration (BA)' },
      { '@type': 'EducationalOrganization', name: 'Marketing Communication (MA)' },
    ];
  }
  return node;
}

export interface Crumb { name: string; url: string; }

function breadcrumbNode(crumbs: Crumb[], pageUrl: string): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.url),
    })),
  };
}

function webPageNode(opts: {
  url: string; title: string; description: string; lang: Lang;
  type?: string; crumbs?: Crumb[]; primaryImage?: string;
  datePublished?: string; dateModified?: string;
}): Node {
  const node: Node = {
    '@type': opts.type ?? 'WebPage',
    '@id': opts.url,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: opts.lang === 'tr' ? 'tr-TR' : 'en',
  };
  if (opts.crumbs?.length) node.breadcrumb = { '@id': `${opts.url}#breadcrumb` };
  if (opts.primaryImage) node.primaryImageOfPage = { '@type': 'ImageObject', url: abs(opts.primaryImage) };
  if (opts.datePublished) node.datePublished = opts.datePublished;
  if (opts.dateModified) node.dateModified = opts.dateModified;
  return node;
}

export function faqNode(faqs: { question: string; answer: string }[], pageUrl: string): Node {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question', name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function serviceNodes(
  groups: { id: string; title: string; lead: string; items: { name: string; desc: string }[] }[],
  pageUrl: string,
): Node[] {
  return groups.map((g) => ({
    '@type': 'Service',
    '@id': `${pageUrl}#${g.id}`,
    name: g.title,
    description: g.lead,
    serviceType: g.title,
    provider: { '@id': ORG_ID },
    areaServed: MARKETS.map((m) => ({ '@type': 'Country', name: m.name, identifier: m.code })),
    audience: { '@type': 'BusinessAudience', name: 'Health tourism clinics, hospitals and private medical practices' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: g.title,
      itemListElement: g.items.map((it) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: it.name, description: it.desc },
      })),
    },
  }));
}

export function articleNode(a: {
  url: string; title: string; description: string; lang: Lang;
  datePublished: string; dateModified?: string; authorId: string;
  image?: string; tags?: string[]; category?: string; wordCount?: number;
}): Node {
  return {
    '@type': 'BlogPosting',
    '@id': `${a.url}#article`,
    isPartOf: { '@id': a.url },
    mainEntityOfPage: { '@id': a.url },
    headline: a.title,
    description: a.description,
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    author: { '@id': personId(a.authorId) },
    publisher: { '@id': ORG_ID },
    inLanguage: a.lang === 'tr' ? 'tr-TR' : 'en',
    ...(a.image ? { image: { '@type': 'ImageObject', url: abs(a.image) } } : {}),
    ...(a.tags?.length ? { keywords: a.tags.join(', ') } : {}),
    ...(a.category ? { articleSection: a.category } : {}),
    ...(a.wordCount ? { wordCount: a.wordCount } : {}),
  };
}

export function itemListNode(
  items: { url: string; name: string }[], pageUrl: string, name: string,
): Node {
  return {
    '@type': 'ItemList',
    '@id': `${pageUrl}#list`,
    name,
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem', position: i + 1, url: abs(it.url), name: it.name,
    })),
  };
}

export function contactPageNode(pageUrl: string): Node {
  return {
    '@type': 'ContactPoint',
    '@id': `${pageUrl}#contactpoint`,
    email: EMAIL,
    contactType: 'sales',
    availableLanguage: ['English', 'Turkish'],
    areaServed: MARKETS.map((m) => m.code),
  };
}

/** schema.org has no "CaseStudy" type. An Article about the project,
 *  plus a real Organization node for the client, is what actually
 *  resolves: it tells a crawler who the client is, that we are the
 *  author, and that the two are connected by the work. */
export function caseStudyNodes(
  study: {
    slug: string; client: string; clientUrl: string; year: string; cover: string;
    /** What the client does, per language. Falls back to the Medlinko wording. */
    clientDescription?: Record<Lang, string>;
    en: { meta: { title: string; description: string } };
    tr: { meta: { title: string; description: string } };
  },
  lang: Lang,
  pageUrl: string,
): Node[] {
  const copy = lang === 'tr' ? study.tr : study.en;
  const clientId = `${pageUrl}#client`;
  return [
    {
      '@type': 'Organization',
      '@id': clientId,
      name: study.client,
      url: study.clientUrl,
      description:
        study.clientDescription?.[lang] ??
        (lang === 'tr'
          ? 'Birleşik Krallık’taki hastaları Türkiye’deki tedaviyle buluşturan sağlık turizmi markası.'
          : 'Health tourism brand connecting UK patients with treatment in Türkiye.'),
    },
    {
      '@type': 'Article',
      '@id': `${pageUrl}#case`,
      isPartOf: { '@id': pageUrl },
      mainEntityOfPage: { '@id': pageUrl },
      headline: copy.meta.title,
      description: copy.meta.description,
      about: { '@id': clientId },
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
      inLanguage: lang === 'tr' ? 'tr-TR' : 'en',
      datePublished: `${study.year}-01-01`,
      image: { '@type': 'ImageObject', url: abs(study.cover) },
      genre: 'Case study',
    },
    {
      '@type': 'CreativeWork',
      '@id': `${pageUrl}#project`,
      name: `${study.client} — website`,
      creator: { '@id': ORG_ID },
      about: { '@id': clientId },
      url: study.clientUrl,
      dateCreated: study.year,
    },
  ];
}

export interface GraphOptions {
  url: string;
  title: string;
  description: string;
  lang: Lang;
  pageType?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ContactPage' | 'ItemPage';
  crumbs?: Crumb[];
  primaryImage?: string;
  datePublished?: string;
  dateModified?: string;
  withTeam?: boolean;
  extra?: Node[];
}

export function buildGraph(o: GraphOptions): object {
  const graph: Node[] = [
    organizationNode(o.lang),
    logoNode(),
    websiteNode(o.lang),
    webPageNode({
      url: o.url, title: o.title, description: o.description, lang: o.lang,
      type: o.pageType, crumbs: o.crumbs, primaryImage: o.primaryImage,
      datePublished: o.datePublished, dateModified: o.dateModified,
    }),
  ];

  if (o.crumbs?.length) graph.push(breadcrumbNode(o.crumbs, o.url));

  const ids = new Set<string>(graph.map((n) => n['@id'] as string));
  const push = (n: Node | null) => {
    if (n && !ids.has(n['@id'] as string)) { ids.add(n['@id'] as string); graph.push(n); }
  };

  // Every team member ships on every page. Organization.employee points at
  // all of them, so emitting only the founder elsewhere would leave dangling
  // @id references — and it keeps each person a stable, site-wide entity.
  TEAM.forEach((m) => push(personNode(m.id, o.lang)));

  if (o.extra?.length) o.extra.forEach(push);

  return { '@context': 'https://schema.org', '@graph': graph };
}
