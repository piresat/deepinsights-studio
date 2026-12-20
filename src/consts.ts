/* Single source of truth for site-wide facts.
   Everything SEO/schema-related reads from here — change it once, it propagates. */

export const SITE_URL = 'https://deepinsights.studio';
export const SITE_NAME = 'DeepInsights.studio';
export const SITE_ALT_NAME = 'Deep Insights Studio';
export const EMAIL = 'hello@deepinsights.studio';

/** Web3Forms public access key (public by design — it only routes mail). */
export const WEB3FORMS_KEY = '1eddf39a-97cb-4b00-9fb9-e619e00f6a7d';

export const LOCALES = ['en', 'tr'] as const;
export type Lang = (typeof LOCALES)[number];
export const DEFAULT_LANG: Lang = 'en';

export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', tr: 'tr_TR' };

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/company/deep-insights-studio/',
  instagram: 'https://www.instagram.com/deepinsights.studio/',
};

export const ADDRESS = {
  locality: 'Istanbul',
  region: 'TR-34',
  country: 'TR',
  countryName: 'Türkiye',
  lat: '41.0082',
  lon: '28.9784',
};

/** Markets we actually sell into. Drives schema areaServed + on-page copy. */
export const MARKETS = [
  { code: 'TR', name: 'Türkiye' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'US', name: 'United States' },
] as const;

/* ------------------------------------------------------------------ */
/* Team — each person becomes a schema.org/Person node.                */
/* `sameAs` matters a lot for entity recognition: fill in every real   */
/* profile URL you have. Leave the array empty rather than guessing.   */
/* ------------------------------------------------------------------ */
export interface TeamMember {
  id: string;
  name: string;
  photo: string;
  sameAs: string[];
  knowsAbout: string[];
  email?: string;
}

export const TEAM: TeamMember[] = [
  {
    id: 'esat-piroglu',
    name: 'Esat Piroğlu',
    photo: '/team/esat-piroglu.jpg',
    sameAs: [
      'https://www.linkedin.com/in/esatpiroglu/',
      'https://www.instagram.com/esatpiroglu/',
      'https://x.com/esatpiroglu',
      'https://www.facebook.com/esat.piroglu',
    ],
    knowsAbout: [
      'Health Tourism Marketing',
      'Authority PR for Doctors',
      'Brand Positioning',
      'Digital Marketing Strategy',
      'Marketing Communication',
    ],
    email: EMAIL,
  },
  {
    id: 'emirhan-oz',
    name: 'Emirhan Öz',
    photo: '/team/emirhan-oz.jpg',
    // Still waiting on Emirhan's profile URLs — an empty array is better
    // than a guessed one, which would point the entity at the wrong person.
    sameAs: [],
    knowsAbout: [
      'Marketing Automation',
      'CRM Architecture',
      'Patient Intake Systems',
      'Conversion Rate Optimisation',
      'Growth Engineering',
    ],
  },
  {
    id: 'kadir-tuncel',
    name: 'Kadir Tuncel',
    photo: '/team/kadir-tuncel.jpg',
    sameAs: ['https://www.linkedin.com/in/kadirtuncel/'],
    knowsAbout: [
      'Technical SEO',
      'International SEO',
      'Structured Data',
      'Generative Engine Optimisation',
      'Search Analytics',
    ],
  },
];

export const FOUNDER_ID = 'esat-piroglu';

/* ------------------------------------------------------------------ */
/* Partners & clients.                                                  */
/* `name` is mandatory: it becomes the image alt text, so search        */
/* engines can tell WHO the logo belongs to. An empty alt (the old      */
/* site's behaviour) tells them nothing at all.                         */
/* ------------------------------------------------------------------ */
export interface Partner {
  name: string;
  /** Short descriptor appended to alt text, e.g. "hair transplant clinic". */
  kind?: string;
  src: string;
  /** Rendered width hint in px, so visually-heavy logos do not dominate. */
  w?: number;
  /** Intrinsic pixel size — emitted as width/height so the browser
   *  reserves the right box and the layout never shifts. */
  nw: number;
  nh: number;
  /** Stacked (taller than wide) logos need more vertical room, or the
   *  height cap squashes their wordmark to an unreadable size. */
  tall?: boolean;
  /** Public website, if we are allowed to link it. */
  url?: string;
}

export const PARTNERS: Partner[] = [
  // Health tourism and clinical clients lead — this is the proof that
  // matters to a doctor deciding whether we understand their field.
  // Esteworld's own file is a white wordmark for a dark header, repainted
  // navy here so it reads on a white card. It is only 222px wide, so it is
  // set below that in CSS pixels and stays sharp on a 2x screen.
  { name: 'Esteworld USA',  kind: 'aesthetic and health group',                    src: '/partners/esteworld-usa.png', w: 110, nw: 222,  nh: 42   },
  { name: 'Medlinko',       kind: 'health tourism platform',                       src: '/partners/medlinko.svg',      w: 140, nw: 1557, nh: 369  },
  { name: 'Dr. Armagan',    kind: 'hair restoration surgeon',                      src: '/partners/dr-armagan.png',    w: 150, nw: 529,  nh: 92   },
  { name: 'Taygun Oluklu',  kind: 'plastic, reconstructive and aesthetic surgeon', src: '/partners/taygun-oluklu.png', w: 104, nw: 258,  nh: 203, tall: true },
  { name: 'Dr. Zafer Kaya', kind: 'plastic surgeon',                               src: '/partners/dr-zafer-kaya.png', w: 80,  nw: 1563, nh: 1563, tall: true },
  { name: 'Cosmeticium',    kind: 'hair and aesthetic surgery clinic',             src: '/partners/partner-03.png',    w: 140, nw: 185,  nh: 100  },
  { name: 'Vive Clinic',    kind: 'aesthetic clinic',                              src: '/partners/partner-01.png',    w: 104, nw: 185,  nh: 100  },
  { name: 'Medaway',        kind: 'medical travel agency',                         src: '/partners/partner-02.png',    w: 112, nw: 185,  nh: 100  },
  // Clients from outside health tourism.
  { name: 'Electrojet',     kind: 'technology company',                            src: '/partners/partner-04.png',    w: 136, nw: 185,  nh: 100  },
  { name: 'Casa Fiaa',      kind: 'brand',                                         src: '/partners/partner-05.png',    w: 120, nw: 185,  nh: 100  },
  { name: 'Actility',       kind: 'technology company',                            src: '/partners/partner-06.png',    w: 124, nw: 185,  nh: 100  },
];

/** Alt text that actually says who the logo belongs to. */
export function partnerAlt(p: Partner, lang: 'en' | 'tr'): string {
  if (lang === 'tr') return `${p.name} logosu`;
  return p.kind ? `${p.name} — ${p.kind} — logo` : `${p.name} logo`;
}
