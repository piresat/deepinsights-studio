import type { Lang } from '../consts';

/* ---------------------------------------------------------------------
   Esteworld USA case study.

   Kept in its own file rather than bolted onto the Medlinko entry: the
   story is different (U.S. market, a live site rebuilt from scratch, a
   different page builder) and it carries two sections Medlinko has no
   use for — the 301 migration and the U.S. localisation.

   Every number here was checked against the live site on 20.12.2026.
   Nothing is estimated. Where a figure could not be counted the same
   way twice, it is not on the page.
   --------------------------------------------------------------------- */

export interface EsteScopeItem { n: string; title: string; body: string }
export interface EsteInfo { src: string; alt: Record<Lang, string> }

/** Verified by HTTP on the live site: each of these really answers 301. */
export const REDIRECTS: { from: string; to: string }[] = [
  { from: '/tummy-tuck',     to: '/tummy-tuck-turkey/' },
  { from: '/blog',           to: '/press/' },
  { from: '/hair-transplant', to: '/press/hair-transplant-guide-us-patients/' },
];

/** The treatment pages linked as pills under the conversion section. */
export const TREATMENTS: { name: string; slug: string }[] = [
  { name: 'Tummy Tuck',         slug: 'tummy-tuck-turkey' },
  { name: 'Rhinoplasty',        slug: 'nose-job-turkey' },
  { name: 'Hair Transplant',    slug: 'hair-transplant-turkey' },
  { name: 'Breast Augmentation', slug: 'breast-augmentation-turkey' },
];

export const INFOGRAPHICS: EsteInfo[] = [
  { src: 'tummy-areas', alt: {
    en: 'Line illustration of a tummy tuck: muscle repair, the belly button, loose lower abdominal skin and the low incision',
    tr: 'Karın germe çizimi: kas onarımı, göbek deliği, alt karındaki sarkık deri ve alçak kesi' } },
  { src: 'tummy-incisions', alt: {
    en: 'Line illustration comparing mini, full and extended tummy tuck incision patterns',
    tr: 'Mini, tam ve genişletilmiş karın germe kesi desenlerini karşılaştıran çizim' } },
  { src: 'tummy-muscle', alt: {
    en: 'Line illustration of abdominal muscle separation before and after repair',
    tr: 'Karın kaslarındaki ayrışmayı onarım öncesi ve sonrasıyla gösteren çizim' } },
  { src: 'implant-silicone', alt: {
    en: 'Line illustration of a silicone gel breast implant',
    tr: 'Silikon jel meme implantı çizimi' } },
  { src: 'implant-saline', alt: {
    en: 'Line illustration of a saline breast implant',
    tr: 'Salin meme implantı çizimi' } },
  { src: 'implant-round', alt: {
    en: 'Line illustration of a round breast implant in side profile',
    tr: 'Yuvarlak meme implantının yandan görünüm çizimi' } },
  { src: 'implant-anatomical', alt: {
    en: 'Line illustration of an anatomical teardrop breast implant in side profile',
    tr: 'Anatomik damla meme implantının yandan görünüm çizimi' } },
  { src: 'implant-over', alt: {
    en: 'Line illustration of a breast implant placed over the chest muscle',
    tr: 'Göğüs kasının üzerine yerleştirilen meme implantı çizimi' } },
];

/** Esteworld's own palette, read off the live site. */
export const PALETTE = [
  { hex: '#132440', en: 'Navy',    tr: 'Lacivert' },
  { hex: '#16476A', en: 'Petrol',  tr: 'Petrol' },
  { hex: '#3B9797', en: 'Teal',    tr: 'Teal' },
  { hex: '#BF092F', en: 'Crimson', tr: 'Kırmızı' },
];

export interface EsteContent {
  meta: { title: string; description: string };
  crumb: string;

  eyebrow: string;
  h1Lead: string;
  h1Accent: string;
  lead: string;
  ctaVisit: string;
  ctaScope: string;
  heroAlt: string;
  heroMobileAlt: string;

  facts: { label: string; value: string }[];

  briefEyebrow: string;
  briefTitle: string;
  briefBody: string[];
  goals: string[];

  scopeEyebrow: string;
  scopeTitle: string;
  scopeLead: string;
  scope: EsteScopeItem[];
  scopeAlt: string;
  scopeMobileAlt: string;

  usEyebrow: string;
  usTitle: string;
  usBody: string;
  usPoints: string[];
  usAlt: string;

  convEyebrow: string;
  convTitle: string;
  convBody: string;
  formEyebrow: string;
  formTitle: string;
  formStep: string;
  formTag: string;
  advisorName: string;
  advisorRole: string;
  advisorReply: string;
  advisorAlt: string;
  waTitle: string;
  waQuestion: string;
  waBody: string;
  waButton: string;
  cardLabel: string;
  cardNote: string;
  pillsLabel: string;

  imgEyebrow: string;
  imgTitle: string;
  imgBody: string;
  imgNote: string;
  glanceAlt: string;
  glanceCaption: string;

  migEyebrow: string;
  migTitle: string;
  migBody: string;
  migOld: string;
  migNew: string;
  migNote: string;

  visEyebrow: string;
  visTitle: string;
  visChecks: string[];
  serpTitle: string;
  serpUrl: string;
  serpDesc: string;
  serpCaption: string;
  llmsCaption: string;

  dsnEyebrow: string;
  dsnTitle: string;
  dsnBody: string;
  dsnSwirl: string;
  dsnSwirlAlt: string;

  resEyebrow: string;
  resTitle: string;
  resBody: string[];
  motionEyebrow: string;
  motionTitle: string;
  motionBody: string;
  motionNote: string;
  playLabel: string;
  pauseLabel: string;
  resAlt: string;

  teamEyebrow: string;
  teamTitle: string;
  teamLead: string;

  nextLabel: string;
  nextTitle: string;
  nextLead: string;

  closeTitle: string;
  closeLead: string;
  closeCta: string;
  closeAlt: string;

  credits: string;
}

export const esteworld = {
  slug: 'esteworld-usa',
  client: 'Esteworld USA',
  clientUrl: 'https://esteworldusa.com/',
  year: '2026',
  sector: { en: 'Health tourism', tr: 'Sağlık turizmi' },
  market: { en: 'United States', tr: 'Amerika Birleşik Devletleri' },
  cover: '/cases/esteworld-usa/cover.webp',

  en: {
    meta: {
      title: 'Esteworld USA case study: health tourism website for U.S. patients | DeepInsights.studio',
      description:
        'How we rebuilt esteworldusa.com for American patients: 31 treatment pages, a treatment-aware enquiry form, New Jersey-first messaging and 301s for every old URL.',
    },
    crumb: 'Esteworld USA',

    eyebrow: 'Case study · Health tourism · United States',
    h1Lead: 'Esteworld USA,',
    h1Accent: 'rebuilt for American patients.',
    lead:
      'Esteworld has treated patients in Istanbul since 1994. Its U.S. office needed a website that could take an American visitor from a search for "tummy tuck in Turkey" to a consultation in New Jersey. We rebuilt esteworldusa.com from the ground up and moved every old URL across without losing one.',
    ctaVisit: 'Visit esteworldusa.com',
    ctaScope: 'See what we did',
    heroAlt: 'The Esteworld USA home page on a desktop screen',
    heroMobileAlt: 'The Esteworld USA home page on a phone',

    facts: [
      { label: 'Client',   value: 'Esteworld USA' },
      { label: 'Sector',   value: 'Health tourism' },
      { label: 'Market',   value: 'United States' },
      { label: 'Platform', value: 'WordPress + Elementor' },
      { label: 'Treatment pages', value: '31' },
      { label: 'Treatment areas', value: '4' },
      { label: 'Live pages', value: '44' },
      { label: 'Launched', value: '2026' },
    ],

    briefEyebrow: 'The brief',
    briefTitle: 'An ocean away, trust has to be built on the page.',
    briefBody: [
      'An American patient considering surgery in Istanbul has more questions than most: who will I meet before I fly, what does it cost in dollars, who looks after me when I am home? The old site answered few of them and looked its age.',
      'Esteworld Health Group has been operating since 1994 and reports patients from 35 countries. None of that was doing any work on the website.',
    ],
    goals: [
      'Start the relationship in the U.S.: a New Jersey office, a U.S. number, a named advisor.',
      'Explain every procedure properly, in the words Americans search with.',
      'Make getting in touch effortless on a phone.',
      'Replace the old site without losing a single link it had earned.',
    ],

    scopeEyebrow: 'Scope',
    scopeTitle: 'What we did.',
    scopeLead: 'Nine pieces of work, over November and December.',
    scope: [
      { n: '01', title: 'Rebuild from scratch', body: 'New design and structure on Elementor. Nothing was carried over from the old theme. We worked on a temporary domain and switched the real one across when it was finished.' },
      { n: '02', title: 'Brand system', body: 'A navy-led palette with red kept for rare emphasis, and a watermark drawn from the swirl inside Esteworld\u2019s logo.' },
      { n: '03', title: '31 treatment pages', body: 'Each built around its own procedure, from hair transplant to veneers, plus a non-invasive hub with per-session prices. One page at a time, published before the next was started.' },
      { n: '04', title: 'Paid-traffic landing page', body: 'A breast augmentation page built around the phrase Americans actually use: "boob job". Form in the hero, four steps, video behind it.' },
      { n: '05', title: 'Problem-first imagery', body: 'Photographs that show the concern a patient arrives with, not a generic beauty shot, and line illustrations that explain what the surgeon does.' },
      { n: '06', title: 'Treatment-aware enquiry form', body: 'One multi-step form across the site that knows which page it is on, and tags every enquiry with the treatment it came from.' },
      { n: '07', title: 'WhatsApp and advisor modules', body: 'A named Patient Care Advisor on every treatment page and in the footer, with one U.S. number behind both the call and the chat link.' },
      { n: '08', title: 'Search-led structure', body: 'URLs that match real searches, one H1 per page, Yoast metadata and social cards, an XML sitemap and an llms.txt for AI assistants.' },
      { n: '09', title: 'Migration without 404s', body: 'Every URL on the old site listed, matched to its new page and given a permanent redirect.' },
    ],
    scopeAlt: 'The Esteworld USA tummy tuck page on a desktop screen',
    scopeMobileAlt: 'The Esteworld USA tummy tuck page on a phone',

    usEyebrow: 'Localisation',
    usTitle: 'Treatment in Istanbul. The relationship starts in New Jersey.',
    usBody:
      'Every page puts the U.S. office first: online or face-to-face consultations in North Bergen, New Jersey; one U.S. phone and WhatsApp number; prices discussed in dollars; aftercare once the patient is home. The landing page tells it as a route with three stops.',
    usPoints: [
      'New Jersey consultation office',
      'One U.S. phone and WhatsApp number',
      'Pricing discussed in dollars',
      'Aftercare after the flight home',
      'U.S.-style careers pages',
    ],
    usAlt: 'The landing page section showing the journey from New Jersey to Istanbul and back home',

    convEyebrow: 'Conversion',
    convTitle: 'One form. It knows which treatment you are reading about.',
    convBody:
      'A visitor on the tummy tuck page sees "Considering Tummy Tuck?" and the advisor\u2019s photo above the form, and skips the question about which procedure they want, because the page already knows. Each step advances on a tap, the screen does not jump, and every enquiry arrives tagged with the treatment and the page it came from.',
    formEyebrow: 'Personalized Medical Assessment',
    formTitle: 'Considering Tummy Tuck?',
    formStep: 'About you · Step 1 of 4',
    formTag: 'Tagged: Tummy Tuck · /tummy-tuck-turkey/',
    advisorName: 'Melike',
    advisorRole: 'Patient Care Advisor',
    advisorReply: 'Usually replies within one business day',
    advisorAlt: 'Melike, Patient Care Advisor at Esteworld USA',
    waTitle: 'Let\u2019s talk about your treatment',
    waQuestion: 'Considering Tummy Tuck in Turkey?',
    waBody: 'Have questions? Chat with Melike about your options, pricing and next steps.',
    waButton: 'Let\u2019s Talk on WhatsApp',
    cardLabel: 'Chat on WhatsApp',
    cardNote: 'The same card sits in the footer of every page.',
    pillsLabel: 'See it live',

    imgEyebrow: 'Explaining the work',
    imgTitle: 'Pictures that show the problem, drawings that explain the fix.',
    imgBody:
      'Before choosing a single photograph we asked what makes someone search for each procedure. The images show that concern rather than a generic beauty shot; the line illustrations show what the surgeon actually does. Real before-and-after cases from Esteworld\u2019s own patients sit beside them, shared with consent.',
    imgNote: 'Illustration only',
    glanceAlt: 'The tummy tuck overview section, with the advisor card and the "Tummy Tuck at a Glance" box',
    glanceCaption:
      'Every treatment page carries an "at a Glance" box: techniques, anaesthesia, recovery, where the consultation happens and where the surgery happens — answered before the patient has to ask.',

    migEyebrow: 'Migration',
    migTitle: 'A new site, and not one broken link.',
    migBody:
      'Rebuilding a live site puts years of search history at risk. We listed every URL on the old esteworldusa.com, matched each one to its new page and set permanent 301 redirects, so patients and search engines arriving from old links land where they should.',
    migOld: 'Old URL',
    migNew: 'New page',
    migNote: 'Three of the mappings, still answering today.',

    visEyebrow: 'Visibility',
    visTitle: 'Written for how Americans search, readable by AI assistants.',
    visChecks: [
      'URLs match the phrase people type: /tummy-tuck-turkey/, /nose-job-turkey/',
      'One H1 per page, H2 sections, H3 detail',
      'Title, meta description and social card on every page',
      'A dedicated share image for each treatment',
      'Structured data and an XML sitemap',
      'An llms.txt that tells assistants where procedures take place and how pricing works',
      '301 redirects for every legacy URL',
      'Lazy-loaded media behind LiteSpeed and Cloudflare',
    ],
    serpTitle: 'Tummy Tuck in Turkey - Esteworld USA',
    serpUrl: 'esteworldusa.com › tummy-tuck-turkey',
    serpDesc:
      'Tummy tuck (abdominoplasty) in Turkey with Esteworld. Flatten and firm the abdomen. Free U.S. consultation and coordinated care in Istanbul.',
    serpCaption: 'How the page describes itself in a result. Not a ranking claim.',
    llmsCaption: 'From esteworldusa.com/llms.txt',

    dsnEyebrow: 'Design',
    dsnTitle: 'A brand mark that works in the background.',
    dsnBody:
      'Esteworld\u2019s logo hides a swirl in its "o". We turned it into a faint watermark that sits on dark sections and runs off the edge of the page: present, never loud. Navy carries the site; teal and red are kept for small moments.',
    dsnSwirl: 'Swirl watermark, 4.5% opacity',
    dsnSwirlAlt: 'The swirl from the Esteworld logo, used as a faint watermark on a navy panel',

    resEyebrow: 'Where it stands',
    resTitle: 'From first search to a consultation in New Jersey.',
    resBody: [
      'esteworldusa.com now covers 31 treatments across four areas, each with its own page, its own imagery and its own route to a named advisor, plus a landing page ready for paid search.',
      'The old site\u2019s links still work. The rules we set on Medlinko held up on a different page builder, in a different market.',
    ],
    resAlt: 'The Esteworld USA rhinoplasty page on a desktop screen',

    teamEyebrow: 'The team',
    teamTitle: 'Who worked on this.',
    teamLead: 'Strategy, build and search — the same three people, start to finish.',

    motionEyebrow: 'Motion',
    motionTitle: 'The paid-search landing page, as it runs.',
    motionBody:
      'A silent pass down the breast augmentation landing page: the enquiry form in the hero, the New Jersey-to-Istanbul journey, then the before-and-after gallery. Recorded from the live site.',
    motionNote: 'Loop · 11 seconds · silent',
    playLabel: 'Play',
    pauseLabel: 'Pause',

    nextLabel: 'Next case study',
    nextTitle: 'Medlinko',
    nextLead: 'A UK-to-Türkiye health tourism brand, built from nothing: 24 treatment pages, treatment-aware forms and 60+ infographics.',

    closeTitle: 'Planning to reach patients in the U.S.?',
    closeLead:
      'If American visitors are finding you and leaving without a word, the problem is usually structural. We can tell you where it is.',
    closeCta: 'Request a strategy call',
    closeAlt: 'Visit esteworldusa.com',

    credits: 'Screenshots and illustrations: Esteworld USA, used with permission.',
  } as EsteContent,

  tr: {
    meta: {
      title: "Esteworld USA vaka çalışması: ABD'li hastalar için sağlık turizmi sitesi | DeepInsights.studio",
      description:
        "esteworldusa.com'u Amerikalı hastalar için nasıl yeniden kurduk: 31 tedavi sayfası, tedaviyi tanıyan form, New Jersey öncelikli iletişim ve her eski URL için 301.",
    },
    crumb: 'Esteworld USA',

    eyebrow: 'Vaka çalışması · Sağlık turizmi · ABD',
    h1Lead: 'Esteworld USA,',
    h1Accent: 'Amerikalı hastalar için yeniden kuruldu.',
    lead:
      'Esteworld 1994\u2019ten beri İstanbul\u2019da hasta tedavi ediyor. ABD ofisinin ihtiyacı olan şey, "tummy tuck in Turkey" aramasıyla gelen bir ziyaretçiyi New Jersey\u2019deki konsültasyona götürebilen bir siteydi. esteworldusa.com\u2019u sıfırdan yeniden kurduk ve eski adreslerin tamamını tek bir kayıp vermeden taşıdık.',
    ctaVisit: "esteworldusa.com'u incele",
    ctaScope: 'Ne yaptığımıza bak',
    heroAlt: 'Esteworld USA ana sayfası, masaüstü ekranında',
    heroMobileAlt: 'Esteworld USA ana sayfası, telefonda',

    facts: [
      { label: 'Müşteri',  value: 'Esteworld USA' },
      { label: 'Sektör',   value: 'Sağlık turizmi' },
      { label: 'Pazar',    value: 'Amerika Birleşik Devletleri' },
      { label: 'Platform', value: 'WordPress + Elementor' },
      { label: 'Tedavi sayfası', value: '31' },
      { label: 'Tedavi alanı', value: '4' },
      { label: 'Yayındaki sayfa', value: '44' },
      { label: 'Yayın', value: '2026' },
    ],

    briefEyebrow: 'Brief',
    briefTitle: 'Okyanusun öbür yanında güven, sayfada kurulur.',
    briefBody: [
      'İstanbul\u2019da ameliyat olmayı düşünen Amerikalı bir hastanın soruları fazladır: uçmadan önce kiminle konuşacağım, dolar olarak ne tutuyor, eve döndüğümde bana kim bakacak? Eski site bunların pek azını yanıtlıyordu ve yaşını gösteriyordu.',
      'Esteworld Health Group 1994\u2019ten beri çalışıyor ve 35 ülkeden hasta kabul ettiğini belirtiyor. Bunların hiçbiri sitede iş görmüyordu.',
    ],
    goals: [
      'İlişki ABD\u2019de başlasın: New Jersey ofisi, ABD numarası, adı olan bir danışman.',
      'Her işlem düzgün anlatılsın — hem de Amerikalıların aradığı kelimelerle.',
      'İletişime geçmek telefonda zahmetsiz olsun.',
      'Eski site, kazandığı tek bir bağlantıyı kaybetmeden yerini yenisine bıraksın.',
    ],

    scopeEyebrow: 'Kapsam',
    scopeTitle: 'Ne yaptık.',
    scopeLead: 'Kasım ve aralık boyunca dokuz iş.',
    scope: [
      { n: '01', title: 'Sıfırdan yeniden kurulum', body: 'Elementor üzerinde yeni tasarım ve yeni yapı. Eski temadan hiçbir şey taşınmadı. Geçici bir domainde çalışıldı, bitince gerçek domaine geçildi.' },
      { n: '02', title: 'Marka sistemi', body: 'Lacivert ağırlıklı bir palet, kırmızı yalnızca ender vurgular için; ve Esteworld logosunun içindeki girdaptan türetilmiş bir filigran.' },
      { n: '03', title: '31 tedavi sayfası', body: 'Saç ekiminden kaplamaya kadar her biri kendi işlemine göre kuruldu; ayrıca seans fiyatlarıyla bir non-invasive hub. Teker teker gidildi, biri yayına girmeden ötekine başlanmadı.' },
      { n: '04', title: 'Reklam landing page\u2019i', body: 'Amerikalıların gerçekten kullandığı ifadeyle kurulmuş bir meme büyütme sayfası: "boob job". Hero\u2019da dört adımlı form, arkasında video.' },
      { n: '05', title: 'Sorunu gösteren görseller', body: 'Genel bir güzellik fotoğrafı değil, hastanın hangi şikâyetle geldiğini gösteren fotoğraflar; ve cerrahın ne yaptığını anlatan çizimler.' },
      { n: '06', title: 'Tedaviyi tanıyan form', body: 'Site genelinde tek bir çok adımlı form; hangi sayfada olduğunu biliyor ve her talebi geldiği tedaviyle etiketliyor.' },
      { n: '07', title: 'WhatsApp ve danışman modülleri', body: 'Her tedavi sayfasında ve footer\u2019da adı olan bir Hasta Danışmanı; arama ve sohbet bağlantısının arkasında tek bir ABD numarası.' },
      { n: '08', title: 'Aramaya göre kurulmuş yapı', body: 'Gerçek aramalarla eşleşen URL\u2019ler, sayfa başına tek H1, Yoast başlık/açıklama ve sosyal kart, XML sitemap ve yapay zekâ asistanları için llms.txt.' },
      { n: '09', title: '404 vermeyen taşıma', body: 'Eski sitedeki her adres listelendi, yeni karşılığıyla eşleştirildi ve kalıcı yönlendirmeye bağlandı.' },
    ],
    scopeAlt: 'Esteworld USA karın germe sayfası, masaüstü ekranında',
    scopeMobileAlt: 'Esteworld USA karın germe sayfası, telefonda',

    usEyebrow: 'Pazara uyarlama',
    usTitle: 'Tedavi İstanbul\u2019da. İlişki New Jersey\u2019de başlar.',
    usBody:
      'Her sayfa önce ABD ofisini koyuyor: North Bergen, New Jersey\u2019de online ya da yüz yüze konsültasyon; tek bir ABD telefon ve WhatsApp numarası; dolar üzerinden konuşulan fiyatlar; hasta eve döndükten sonra devam eden takip. Landing page bunu üç duraklı bir güzergâh olarak anlatıyor.',
    usPoints: [
      'New Jersey konsültasyon ofisi',
      'Tek ABD telefon ve WhatsApp numarası',
      'Dolar üzerinden konuşulan fiyat',
      'Eve dönüşte devam eden takip',
      'ABD tarzı kariyer sayfaları',
    ],
    usAlt: 'Landing page\u2019deki New Jersey \u2013 İstanbul \u2013 eve dönüş güzergâhı bölümü',

    convEyebrow: 'Dönüşüm',
    convTitle: 'Tek form. Hangi tedaviyi okuduğunuzu biliyor.',
    convBody:
      'Karın germe sayfasındaki ziyaretçi formun üstünde "Considering Tummy Tuck?" başlığını ve danışmanın fotoğrafını görüyor; hangi işlemi istediği sorusunu atlıyor, çünkü sayfa bunu zaten biliyor. Her adım tek dokunuşla ilerliyor, ekran zıplamıyor ve her talep geldiği tedavi ve sayfayla etiketlenmiş olarak düşüyor.',
    formEyebrow: 'Personalized Medical Assessment',
    formTitle: 'Considering Tummy Tuck?',
    formStep: 'About you · Step 1 of 4',
    formTag: 'Etiket: Tummy Tuck · /tummy-tuck-turkey/',
    advisorName: 'Melike',
    advisorRole: 'Hasta Danışmanı',
    advisorReply: 'Genellikle bir iş günü içinde yanıtlıyor',
    advisorAlt: 'Melike, Esteworld USA Hasta Danışmanı',
    waTitle: 'Tedavinizi konuşalım',
    waQuestion: "Türkiye'de karın germe mi düşünüyorsunuz?",
    waBody: 'Sorularınız mı var? Seçenekleriniz, fiyatlar ve sonraki adımlar için Melike ile konuşun.',
    waButton: "WhatsApp'tan konuşalım",
    cardLabel: "WhatsApp'tan yazın",
    cardNote: 'Aynı kart her sayfanın footer\u2019ında duruyor.',
    pillsLabel: 'Canlıda gör',

    imgEyebrow: 'İşi anlatmak',
    imgTitle: 'Sorunu gösteren fotoğraflar, çözümü anlatan çizimler.',
    imgBody:
      'Tek bir fotoğraf seçmeden önce şunu sorduk: insanı bu işlemi aratan şey ne? Görseller genel bir güzellik karesi yerine o şikâyeti gösteriyor; çizimler cerrahın gerçekte ne yaptığını anlatıyor. Yanlarında Esteworld\u2019ün kendi hastalarının öncesi\u2013sonrası vakaları duruyor, izinle paylaşıldı.',
    imgNote: 'Yalnızca illüstrasyon',
    glanceAlt: 'Karın germe sayfasının genel bakış bölümü; danışman kartı ve "Tummy Tuck at a Glance" kutusu',
    glanceCaption:
      'Her tedavi sayfasında bir "at a Glance" kutusu var: teknikler, anestezi, iyileşme, konsültasyonun nerede olduğu ve ameliyatın nerede yapıldığı — hasta sormak zorunda kalmadan yanıtlanıyor.',

    migEyebrow: 'Taşıma',
    migTitle: 'Yeni site, tek bir kırık link yok.',
    migBody:
      'Yayındaki bir siteyi yeniden kurmak, yıllarca birikmiş arama geçmişini riske atar. Eski esteworldusa.com\u2019daki her adresi listeledik, her birini yeni sayfasıyla eşleştirdik ve kalıcı 301 yönlendirmelerini kurduk; böylece eski bağlantılardan gelen hastalar da arama motorları da olmaları gereken yere düşüyor.',
    migOld: 'Eski adres',
    migNew: 'Yeni sayfa',
    migNote: 'Eşlemelerden üçü; bugün hâlâ çalışıyor.',

    visEyebrow: 'Görünürlük',
    visTitle: 'Amerikalıların aradığı dille yazıldı, yapay zekâ asistanları da okuyabiliyor.',
    visChecks: [
      'URL\u2019ler insanların yazdığı ifadeyle aynı: /tummy-tuck-turkey/, /nose-job-turkey/',
      'Sayfa başına tek H1, bölümler H2, ayrıntılar H3',
      'Her sayfada başlık, meta açıklama ve sosyal kart',
      'Her tedavi için ayrı paylaşım görseli',
      'Yapılandırılmış veri ve XML sitemap',
      'İşlemlerin nerede yapıldığını ve fiyatlandırmanın nasıl işlediğini asistanlara anlatan bir llms.txt',
      'Her eski adres için 301 yönlendirme',
      'LiteSpeed ve Cloudflare arkasında lazy-load edilen medya',
    ],
    serpTitle: 'Tummy Tuck in Turkey - Esteworld USA',
    serpUrl: 'esteworldusa.com › tummy-tuck-turkey',
    serpDesc:
      'Tummy tuck (abdominoplasty) in Turkey with Esteworld. Flatten and firm the abdomen. Free U.S. consultation and coordinated care in Istanbul.',
    serpCaption: 'Sayfanın bir sonuçta kendini nasıl tanıttığı. Sıralama iddiası değil.',
    llmsCaption: "esteworldusa.com/llms.txt'ten",

    dsnEyebrow: 'Tasarım',
    dsnTitle: 'Arka planda çalışan bir marka izi.',
    dsnBody:
      'Esteworld\u2019ün logosu "o" harfinin içinde bir girdap saklıyor. Onu, koyu bölümlerin üzerinde duran ve sayfanın kenarından taşan soluk bir filigrana dönüştürdük: var, ama hiç bağırmıyor. Siteyi lacivert taşıyor; teal ve kırmızı küçük anlara saklandı.',
    dsnSwirl: 'Girdap filigranı, %4,5 opaklık',
    dsnSwirlAlt: 'Esteworld logosundaki girdap, lacivert bir panelde soluk filigran olarak',

    resEyebrow: 'Geldiği yer',
    resTitle: 'İlk aramadan New Jersey\u2019deki konsültasyona.',
    resBody: [
      'esteworldusa.com artık dört alanda 31 tedaviyi kapsıyor; her birinin kendi sayfası, kendi görselleri ve adı olan bir danışmana giden kendi yolu var. Üstüne, reklama hazır bir landing page.',
      'Eski sitenin bağlantıları hâlâ çalışıyor. Medlinko\u2019da koyduğumuz kurallar, başka bir page builder\u2019da ve başka bir pazarda da ayakta kaldı.',
    ],
    resAlt: 'Esteworld USA burun estetiği sayfası, masaüstü ekranında',

    teamEyebrow: 'Ekip',
    teamTitle: 'Bu işi kimler yaptı.',
    teamLead: 'Strateji, kurulum ve arama — baştan sona aynı üç kişi.',

    motionEyebrow: 'Motion',
    motionTitle: 'Reklam açılış sayfası, çalışırken.',
    motionBody:
      'Göğüs estetiği açılış sayfasında sessiz bir gezinti: hero\u2019daki danışma formu, New Jersey\u2013İstanbul yolculuğu ve öncesi\u2013sonrası galerisi. Canlı siteden kaydedildi.',
    motionNote: 'Loop · 11 saniye · sessiz',
    playLabel: 'Oynat',
    pauseLabel: 'Durdur',

    nextLabel: 'Sıradaki vaka çalışması',
    nextTitle: 'Medlinko',
    nextLead: "İngiltere'den Türkiye'ye çalışan bir sağlık turizmi markası, sıfırdan kuruldu: 24 tedavi sayfası, tedaviyi tanıyan formlar ve 60+ infografik.",

    closeTitle: 'ABD\u2019deki hastalara ulaşmayı mı planlıyorsunuz?',
    closeLead:
      'Amerikalı ziyaretçiler sizi bulup tek kelime etmeden çıkıyorsa, sorun genelde yapısaldır. Nerede olduğunu size söyleyebiliriz.',
    closeCta: 'Strateji görüşmesi talep et',
    closeAlt: "esteworldusa.com'u incele",

    credits: 'Ekran görüntüleri ve çizimler: Esteworld USA, izinle kullanılmıştır.',
  } as EsteContent,
};

export function esteCopy(lang: Lang): EsteContent {
  return lang === 'tr' ? esteworld.tr : esteworld.en;
}
