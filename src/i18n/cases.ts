import type { Lang } from '../consts';
import { esteworld } from './cases-esteworld';

/* ====================================================================
   Case studies. One entry per client, both languages side by side so
   they cannot drift. `slug` is shared across languages; only the URL
   prefix differs (/case-studies vs /tr/vaka-calismalari).
   ==================================================================== */

export interface Infographic { src: string; label: string; alt: string; }
export interface ScopeItem { n: string; title: string; body: string; }
export interface SeoCheck { title: string; body: string; }

export interface CaseContent {
  meta: { title: string; description: string };
  eyebrow: string;
  h1Lead: string;
  h1Accent: string;
  lead: string;
  ctaVisit: string;
  ctaScope: string;

  facts: { label: string; value: string }[];
  stats: { value: string; label: string }[];

  briefEyebrow: string;
  briefTitle: string;
  briefBody: string[];
  briefPoints: string[];

  scopeEyebrow: string;
  scopeTitle: string;
  scopeLead: string;
  scope: ScopeItem[];

  ctaEyebrow: string;
  ctaTitle: string;
  ctaLead: string;
  switchLabel: string;
  formLabel: string;
  formNote: { strong: string; rest: string };
  waLabel: string;
  waNote: { strong: string; rest: string };
  cardLabel: string;
  cardNote: { strong: string; rest: string };
  leadTagTreatment: string;
  leadTagSource: string;

  infoEyebrow: string;
  infoTitle: string;
  infoLead: string;

  seoEyebrow: string;
  seoTitle: string;
  seoLead: string;
  seoChecks: SeoCheck[];
  serpLabel: string;
  schemaLabel: string;
  llmsLabel: string;

  motionEyebrow: string;
  motionTitle: string;
  motionBody: string;
  motionCaptionless: string;
  playLabel: string;
  pauseLabel: string;

  resultEyebrow: string;
  resultTitle: string;
  resultBody: string[];

  teamEyebrow: string;
  teamTitle: string;
  teamLead: string;

  nextLabel: string;
  nextTitle: string;
  nextLead: string;

  closeEyebrow: string;
  closeTitle: string;
  closeLead: string;
  closeCta: string;
  closeAlt: string;

  credits: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  clientUrl: string;
  clientLogo: string;
  year: string;
  /** Plain-language sector and market, for llms.txt and the index card. */
  sector: Record<Lang, string>;
  market: Record<Lang, string>;
  cover: string;
  infographics: { src: string; en: Infographic; tr: Infographic }[];
  treatments: { name: string; slug: string }[];
  en: CaseContent;
  tr: CaseContent;
}

const ig = (src: string, enLabel: string, enAlt: string, trLabel: string, trAlt: string) => ({
  src: `/cases/medlinko/${src}.webp`,
  en: { src: `/cases/medlinko/${src}.webp`, label: enLabel, alt: enAlt },
  tr: { src: `/cases/medlinko/${src}.webp`, label: trLabel, alt: trAlt },
});

export const medlinko: CaseStudy = {
  slug: 'medlinko',
  client: 'Medlinko',
  clientUrl: 'https://medlinko.co.uk/',
  clientLogo: '/cases/medlinko/logo-white.webp',
  year: '2026',
  sector: { en: 'Health tourism', tr: 'Sağlık turizmi' },
  market: { en: 'United Kingdom', tr: 'İngiltere' },
  cover: '/cases/medlinko/site-home.webp',

  treatments: [
    { name: 'Rhinoplasty', slug: 'rhinoplasty-turkey' },
    { name: 'Hair Transplant', slug: 'hair-transplant-turkey' },
    { name: 'Dental Implants', slug: 'dental-implants-turkey' },
    { name: 'Tummy Tuck', slug: 'tummy-tuck-turkey' },
  ],

  infographics: [
    ig('rhinoplasty-what-it-can-address', 'Rhinoplasty', 'Rhinoplasty infographic: the areas nose surgery can address', 'Rinoplasti', 'Rinoplasti infografiği: burun estetiğinin düzeltebildiği alanlar'),
    ig('how-a-dental-implant-works', 'Dental implants', 'Infographic showing the parts of a dental implant and how it works', 'Diş implantı', 'Diş implantının yapısını ve çalışma prensibini gösteren infografik'),
    ig('rhinoplasty-cost-uk-vs-turkey', 'Rhinoplasty cost', 'Infographic comparing rhinoplasty cost in the UK and Türkiye', 'Rinoplasti maliyeti', 'Rinoplasti maliyetini İngiltere ve Türkiye için karşılaştıran infografik'),
    ig('facelift-and-neck-lift-areas', 'Facelift', 'Infographic of the areas treated by a facelift and neck lift', 'Yüz germe', 'Yüz ve boyun germenin uygulandığı alanları gösteren infografik'),
    ig('all-on-4-vs-all-on-6-dental-implants', 'All-on-4 vs All-on-6', 'Infographic comparing All-on-4 and All-on-6 dental implant systems', 'All-on-4 ve All-on-6', 'All-on-4 ve All-on-6 implant sistemlerini karşılaştıran infografik'),
    ig('brow-lift-vs-eyelid-surgery-areas', 'Brow lift', 'Infographic comparing brow lift and eyelid surgery treatment areas', 'Kaş kaldırma', 'Kaş kaldırma ve göz kapağı estetiği alanlarını karşılaştıran infografik'),
    ig('dental-veneers-vs-crowns', 'Veneers vs crowns', 'Infographic showing the difference between dental veneers and crowns', 'Veneer ve kron', 'Diş kaplama ile kron arasındaki farkı gösteren infografik'),
    ig('liposuction-treatment-areas', 'Liposuction', 'Infographic of the body areas treated with liposuction', 'Liposuction', 'Liposuction uygulanan vücut bölgelerini gösteren infografik'),
    ig('hollywood-smile-journey', 'Hollywood smile', 'Infographic of the Hollywood smile treatment journey, step by step', 'Hollywood smile', 'Hollywood smile tedavi sürecini adım adım gösteren infografik'),
    ig('types-of-tummy-tuck', 'Tummy tuck', 'Infographic showing the types of tummy tuck surgery', 'Karın germe', 'Karın germe ameliyatı türlerini gösteren infografik'),
    ig('otoplasty-ear-projection', 'Otoplasty', 'Infographic showing ear projection and angle in otoplasty', 'Kulak estetiği', 'Kulak açısını ve çıkıntısını gösteren infografik'),
    ig('mommy-makeover-procedure-combinations', 'Mommy makeover', 'Infographic of procedure combinations in a mommy makeover', 'Mommy makeover', 'Mommy makeover prosedür kombinasyonlarını gösteren infografik'),
  ],

  /* ---------------------------------------------------------------- */
  en: {
    meta: {
      title: 'Medlinko Case Study | DeepInsights.studio',
      description:
        'How we designed and built Medlinko, a UK-to-Türkiye health tourism brand: 24 treatment pages, treatment-aware enquiry forms, 60+ infographics and technical SEO.',
    },
    eyebrow: 'Case study · Health tourism',
    h1Lead: 'Medlinko is',
    h1Accent: 'live.',
    lead:
      'Medlinko brings UK patients to treatment in Istanbul. We designed and built the website that has to earn their trust first — before anyone books a flight.',
    ctaVisit: 'Visit medlinko.co.uk',
    ctaScope: 'See what we did',

    facts: [
      { label: 'Client', value: 'Medlinko' },
      { label: 'Sector', value: 'Health tourism' },
      { label: 'Target market', value: 'United Kingdom' },
      { label: 'Platform', value: 'WordPress' },
    ],
    stats: [
      { value: '24', label: 'Treatment pages' },
      { value: '5', label: 'Treatment categories' },
      { value: '60+', label: 'Custom infographics' },
      { value: '2026', label: 'Launched' },
    ],

    briefEyebrow: 'The brief',
    briefTitle: 'A patient decides before they ever call.',
    briefBody: [
      'A British patient considering surgery abroad does the whole decision alone, on a phone, months before anyone at the clinic hears from them. They compare prices, read about recovery, look for someone to blame if it goes wrong — and most health tourism sites answer none of it.',
      'Medlinko had the harder version of that problem: a consultation in the UK, treatment in Türkiye, two countries in one promise. The site had to make that sequence feel ordinary rather than risky.',
    ],
    briefPoints: [
      'Explain each treatment well enough to replace a consultation',
      'Show the price difference without making it the only argument',
      'Put a named human in front of the patient before they commit',
      'Rank for how British patients actually phrase the search',
    ],

    scopeEyebrow: 'Scope',
    scopeTitle: 'What we did',
    scopeLead:
      'From interface design to content structure, conversion modules to technical SEO, we handled the site end to end.',
    scope: [
      { n: '01', title: 'Corporate interface', body: 'A calm, corporate interface built on the brand identity.' },
      { n: '02', title: 'Category and treatment pages', body: 'Hair, breast, face, body and dental: a category page and a page per treatment.' },
      { n: '03', title: 'Infographics and visuals', body: 'Custom infographics that make each treatment understandable at a glance.' },
      { n: '04', title: 'CTA modules', body: 'Brand-specific calls to action placed at the points in the page where a patient is ready.' },
      { n: '05', title: 'Treatment-aware forms', body: 'Forms that show the coordinator and tag every enquiry with the treatment it came from.' },
      { n: '06', title: 'WhatsApp modules', body: 'Direct routes to the coordinator, on the treatment pages and site-wide.' },
      { n: '07', title: 'Search-led structure', body: 'Headings, content, URL structure and metadata built from real search demand.' },
      { n: '08', title: 'E-E-A-T and structured data', body: 'Schema, Open Graph and llms.txt, with E-E-A-T signals through the content.' },
      { n: '09', title: 'Mobile and speed', body: 'Mobile behaviour and performance checked on every page.' },
    ],

    ctaEyebrow: 'Conversion',
    ctaTitle: 'Everything on the page serves one thing: getting in touch.',
    ctaLead:
      'In health tourism the hard step is the first message. We built the modules that ask for it — a form that knows which treatment it is on, and a coordinator with a name and a face.',
    switchLabel: 'See how the modules change per treatment:',
    formLabel: 'Treatment-aware enquiry form',
    formNote: {
      strong: 'One form, every treatment.',
      rest: ' A single form runs site-wide; the treatment name comes from the page it sits on, and every enquiry arrives tagged with it. The step-by-step structure keeps it short enough to finish.',
    },
    waLabel: 'Treatment page WhatsApp CTA',
    waNote: {
      strong: 'The right question at the right moment.',
      rest: ' Placed straight after price and process, this module calls the treatment by name and invites the patient to talk to the coordinator directly.',
    },
    cardLabel: 'Site-wide coordinator card',
    cardNote: {
      strong: 'A face on every page.',
      rest: ' On the home page, the treatment pages and in the footer, this compact card tells the patient who they will be talking to. In health tourism, trust starts with a name and a face.',
    },
    leadTagTreatment: 'New enquiry · Treatment:',
    leadTagSource: 'Source page:',

    infoEyebrow: 'Explaining the work',
    infoTitle: 'Infographics that do the explaining',
    infoLead:
      'For each treatment we drew the areas it addresses, the technical differences, the process and the cost comparison — in the brand palette, readable in one look.',

    seoEyebrow: 'Visibility',
    seoTitle: 'Built for search engines and AI assistants',
    seoLead:
      'Every treatment page was structured around what UK patients actually type into Google, and marked up so AI assistants read the site correctly too.',
    seoChecks: [
      { title: 'Structured around real search demand', body: 'Headings and content follow the phrases patients use in the target market.' },
      { title: 'URLs that match the search', body: 'The search "rhinoplasty in Turkey" lands on /rhinoplasty-turkey/.' },
      { title: 'Correct heading hierarchy', body: 'One H1 per page, H2 for sections, H3 for subsections.' },
      { title: 'Google E-E-A-T', body: 'Experience, expertise, authoritativeness and trust signals carried through the content.' },
      { title: 'Schema markup', body: 'WebPage, WebSite, Organization, BreadcrumbList and ImageObject across the site.' },
      { title: 'Open Graph', body: 'A share title, description and image defined for every page.' },
      { title: 'llms.txt', body: 'A plain-text map of the site so language models read it correctly.' },
      { title: 'Redirects and speed', body: '301s on every URL change, lazy-loaded images, mobile and speed checks throughout.' },
    ],
    serpLabel: 'How it appears in search',
    schemaLabel: 'Structured data',
    llmsLabel: 'llms.txt',

    motionEyebrow: 'Motion',
    motionTitle: 'The hair transplant page moves, quietly',
    motionBody:
      'The hair pages open on a slow line animation rather than a photograph — strands drawing themselves across a pale ground. It carries the subject without showing a scalp, which is the problem every hair clinic site has. Shipped as a silent loop in two cuts, landscape and portrait, so a phone never downloads the desktop file.',
    motionCaptionless: 'Loop · 12 seconds · silent',
    playLabel: 'Play the loop',
    pauseLabel: 'Pause the loop',

    resultEyebrow: 'Where it stands',
    resultTitle: 'A site that answers before it asks',
    resultBody: [
      'Medlinko now has 24 treatment pages that each carry their own search intent, their own infographic and their own route to a named coordinator. The enquiry that arrives already says which treatment it came from, so the follow-up starts informed.',
      'The structure is the point. Pages can be added without redesigning anything, and each new treatment inherits the same form, the same markup and the same path to a conversation.',
    ],

    teamEyebrow: 'The team',
    teamTitle: 'Who worked on this',
    teamLead: 'A small senior team. The people below ran the project from brief to launch.',

    nextLabel: 'Next case study',
    nextTitle: 'Esteworld USA',
    nextLead:
      'A 44-page U.S. site for an Istanbul clinic group: treatment pages, a consultation form built for American patients, and the redirects that kept the old URLs working.',

    closeEyebrow: 'Next project',
    closeTitle: "Let's talk about your health tourism brand.",
    closeLead:
      'If patients are reaching your site and leaving without a message, the gap is usually structural. We can tell you where it is.',
    closeCta: 'Request a strategy call',
    closeAlt: 'Visit medlinko.co.uk',

    credits: 'Screenshots and infographics: Medlinko, used with permission.',
  },

  /* ---------------------------------------------------------------- */
  tr: {
    meta: {
      title: 'Medlinko Vaka Çalışması | DeepInsights.studio',
      description:
        "Medlinko'nun web sitesini nasıl tasarlayıp geliştirdik: 24 tedavi sayfası, tedaviye özel formlar, 60+ infografik ve teknik SEO.",
    },
    eyebrow: 'Vaka çalışması · Sağlık turizmi',
    h1Lead: 'Medlinko',
    h1Accent: 'yayında.',
    lead:
      "Medlinko, Birleşik Krallık'taki hastaları İstanbul'daki tedaviyle buluşturuyor. Biz de bu güveni daha uçak bileti alınmadan kazanması gereken web sitesini tasarlayıp geliştirdik.",
    ctaVisit: 'medlinko.co.uk adresini ziyaret et',
    ctaScope: 'Neler yaptık',

    facts: [
      { label: 'Müşteri', value: 'Medlinko' },
      { label: 'Sektör', value: 'Sağlık turizmi' },
      { label: 'Hedef pazar', value: 'Birleşik Krallık' },
      { label: 'Altyapı', value: 'WordPress' },
    ],
    stats: [
      { value: '24', label: 'Tedavi sayfası' },
      { value: '5', label: 'Tedavi kategorisi' },
      { value: '60+', label: 'Özel infografik' },
      { value: '2026', label: 'Yayın yılı' },
    ],

    briefEyebrow: 'Brief',
    briefTitle: 'Hasta, telefon açmadan çok önce kararını veriyor.',
    briefBody: [
      'Yurt dışında ameliyat düşünen bir İngiliz hasta, bütün kararı tek başına, telefonunda, klinikle konuşmadan aylar önce veriyor. Fiyatları karşılaştırıyor, iyileşme sürecini okuyor, bir şey ters giderse kime başvuracağını arıyor — ve sağlık turizmi sitelerinin çoğu bu soruların hiçbirini yanıtlamıyor.',
      "Medlinko'da problemin daha zoru vardı: İngiltere'de konsültasyon, Türkiye'de tedavi. Tek bir vaatte iki ülke. Sitenin görevi bu sıralamayı riskli değil, olağan hissettirmekti.",
    ],
    briefPoints: [
      'Her tedaviyi konsültasyonun yerini tutacak kadar iyi anlatmak',
      'Fiyat farkını, tek argüman hâline getirmeden göstermek',
      'Hasta karar vermeden önce karşısına adı olan bir insan koymak',
      'İngiliz hastanın aramayı gerçekte nasıl yazdığına göre sıralanmak',
    ],

    scopeEyebrow: 'Kapsam',
    scopeTitle: 'Neler yaptık',
    scopeLead:
      'Arayüz tasarımından içerik kurgusuna, dönüşüm modüllerinden teknik SEO\u2019ya kadar sitenin tamamını uçtan uca ele aldık.',
    scope: [
      { n: '01', title: 'Kurumsal arayüz', body: 'Marka kimliğine oturan, sakin ve kurumsal bir arayüz.' },
      { n: '02', title: 'Kategori ve tedavi sayfaları', body: 'Saç, göğüs, yüz, vücut ve diş: kategori sayfaları ve her tedaviye ayrı sayfa.' },
      { n: '03', title: 'İnfografikler ve görseller', body: 'Her tedaviyi tek bakışta anlaşılır kılan özel infografikler.' },
      { n: '04', title: 'CTA modülleri', body: 'Hastanın hazır olduğu noktalara yerleştirilmiş, markaya özel çağrı modülleri.' },
      { n: '05', title: 'Tedaviye özel formlar', body: 'Koordinatörü gösteren ve her başvuruyu geldiği tedaviyle etiketleyen formlar.' },
      { n: '06', title: 'WhatsApp modülleri', body: 'Tedavi sayfalarında ve site genelinde koordinatöre doğrudan erişim.' },
      { n: '07', title: 'Arama odaklı kurgu', body: 'Gerçek arama talebinden türetilmiş başlık, içerik, URL yapısı ve meta ayarları.' },
      { n: '08', title: 'E-E-A-T ve yapısal veri', body: 'Schema, Open Graph ve llms.txt; içerik boyunca E-E-A-T sinyalleri.' },
      { n: '09', title: 'Mobil ve hız', body: 'Her sayfada mobil davranış ve performans kontrolü.' },
    ],

    ctaEyebrow: 'Dönüşüm',
    ctaTitle: 'Sayfadaki her şey tek bir amaca hizmet ediyor: iletişim.',
    ctaLead:
      'Sağlık turizminde zor adım ilk mesajdır. Onu isteyen modülleri kurduk: hangi tedavi sayfasında olduğunu bilen bir form ve adı, yüzü olan bir koordinatör.',
    switchLabel: 'Modüllerin tedaviye göre nasıl değiştiğini görün:',
    formLabel: 'Tedaviye özel başvuru formu',
    formNote: {
      strong: 'Tek form, her tedaviye uyum.',
      rest: ' Site genelinde tek bir form çalışıyor; tedavi adı bulunduğu sayfadan geliyor ve her başvuru o tedaviyle etiketlenerek ulaşıyor. Adım adım yapı, formu bitirilebilecek kadar kısa tutuyor.',
    },
    waLabel: "Tedavi sayfası WhatsApp CTA'sı",
    waNote: {
      strong: 'Doğru anda, doğru soru.',
      rest: ' Fiyat ve süreç bilgisinin hemen ardından gelen bu modül, tedavinin adıyla sesleniyor ve hastayı koordinatörle doğrudan konuşmaya çağırıyor.',
    },
    cardLabel: 'Site geneli koordinatör kartı',
    cardNote: {
      strong: 'Her sayfada bir yüz.',
      rest: ' Ana sayfada, tedavi sayfalarında ve footer\u2019da yer alan bu kompakt kart, hastanın kiminle konuşacağını baştan bilmesini sağlıyor. Sağlık turizminde güven bir isim ve yüzle başlar.',
    },
    leadTagTreatment: 'Yeni başvuru · Tedavi:',
    leadTagSource: 'Kaynak sayfa:',

    infoEyebrow: 'Görsel anlatım',
    infoTitle: 'Anlatma işini üstlenen infografikler',
    infoLead:
      'Her tedavi için uygulama alanlarını, teknik farkları, süreci ve maliyet karşılaştırmasını çizdik — markanın renk paletinde, tek bakışta okunacak şekilde.',

    seoEyebrow: 'Görünürlük',
    seoTitle: 'Arama motorları ve yapay zekâ için kurgulandı',
    seoLead:
      "Her tedavi sayfası, İngiliz hastaların Google'a gerçekte yazdığı ifadelere göre yapılandırıldı ve yapay zekâ asistanlarının da doğru okuyabileceği şekilde işaretlendi.",
    seoChecks: [
      { title: 'Gerçek arama talebine göre kurgu', body: 'Başlıklar ve içerik, hedef pazarda hastaların kullandığı ifadelerden türetildi.' },
      { title: 'Aramayla birebir örtüşen URL', body: '"rhinoplasty in Turkey" araması /rhinoplasty-turkey/ adresine iniyor.' },
      { title: 'Doğru başlık hiyerarşisi', body: 'Her sayfada tek H1, bölümlerde H2, alt başlıklarda H3.' },
      { title: 'Google E-E-A-T', body: 'Deneyim, uzmanlık, yetkinlik ve güvenilirlik sinyalleri içerik boyunca taşındı.' },
      { title: 'Schema işaretlemeleri', body: 'Site genelinde WebPage, WebSite, Organization, BreadcrumbList ve ImageObject.' },
      { title: 'Open Graph', body: 'Her sayfa için paylaşım başlığı, açıklaması ve görseli tanımlandı.' },
      { title: 'llms.txt', body: 'Dil modellerinin siteyi doğru okuması için düz metin bir site haritası.' },
      { title: 'Yönlendirme ve hız', body: 'URL değişikliklerinde 301, görsellerde lazy load, baştan sona mobil ve hız kontrolü.' },
    ],
    serpLabel: 'Arama sonucunda görünüşü',
    schemaLabel: 'Yapısal veri',
    llmsLabel: 'llms.txt',

    motionEyebrow: 'Hareket',
    motionTitle: 'Saç ekimi sayfası sessizce hareket ediyor',
    motionBody:
      'Saç sayfaları fotoğrafla değil, yavaş bir çizgi animasyonuyla açılıyor: açık bir zeminde kendini çizen tel demetleri. Konuyu saçlı deri göstermeden taşıyor — ki bu her saç ekimi sitesinin problemidir. Sessiz bir döngü olarak, yatay ve dikey iki kurguda teslim edildi; telefon masaüstü dosyasını hiç indirmiyor.',
    motionCaptionless: 'Döngü · 12 saniye · sessiz',
    playLabel: 'Döngüyü oynat',
    pauseLabel: 'Döngüyü duraklat',

    resultEyebrow: 'Gelinen nokta',
    resultTitle: 'Sormadan önce yanıtlayan bir site',
    resultBody: [
      "Medlinko'nun artık 24 tedavi sayfası var; her biri kendi arama niyetini, kendi infografiğini ve adı olan bir koordinatöre giden kendi yolunu taşıyor. Gelen başvuru hangi tedaviden geldiğini kendisi söylüyor, böylece dönüş bilgiyle başlıyor.",
      'Asıl mesele kurulan yapı. Yeni sayfa eklemek için hiçbir şeyin yeniden tasarlanması gerekmiyor; her yeni tedavi aynı formu, aynı işaretlemeyi ve konuşmaya giden aynı yolu devralıyor.',
    ],

    teamEyebrow: 'Ekip',
    teamTitle: 'Bu projede kimler çalıştı',
    teamLead: 'Küçük ve kıdemli bir ekip. Projeyi brief\u2019ten yayına kadar aşağıdaki isimler yürüttü.',

    nextLabel: 'Sıradaki vaka çalışması',
    nextTitle: 'Esteworld USA',
    nextLead:
      'İstanbul merkezli bir klinik grubu için 44 sayfalık ABD sitesi: tedavi sayfaları, Amerikalı hastalar için kurgulanmış danışma formu ve eski adresleri ayakta tutan yönlendirmeler.',

    closeEyebrow: 'Sıradaki proje',
    closeTitle: 'Sağlık turizmi markanızı konuşalım.',
    closeLead:
      'Hastalar sitenize ulaşıp mesaj bırakmadan çıkıyorsa, sorun genelde yapısaldır. Nerede olduğunu size söyleyebiliriz.',
    closeCta: 'Strateji görüşmesi talep et',
    closeAlt: "medlinko.co.uk'u incele",

    credits: 'Ekran görüntüleri ve infografikler: Medlinko, izinle kullanılmıştır.',
  },
};

/* ------------------------------------------------------------------ */
/* The index, the sitemap and llms.txt only ever need this much of a    */
/* case study. Each study keeps its own full shape in its own file,     */
/* because the stories are not the same shape.                          */
/* ------------------------------------------------------------------ */
export interface CaseSummary {
  slug: string;
  client: string;
  clientUrl: string;
  year: string;
  sector: Record<Lang, string>;
  market: Record<Lang, string>;
  cover: string;
  en: { meta: { title: string; description: string }; eyebrow: string; lead: string; facts: { label: string; value: string }[] };
  tr: { meta: { title: string; description: string }; eyebrow: string; lead: string; facts: { label: string; value: string }[] };
}

/* Newest first: this is the order the index page shows. */
export const CASES: CaseSummary[] = [esteworld, medlinko];

export function getCase(slug: string): CaseSummary | undefined {
  return CASES.find((c) => c.slug === slug);
}
export function caseCopy(c: CaseStudy, lang: Lang): CaseContent {
  return lang === 'tr' ? c.tr : c.en;
}

/** The subset the index card needs, for any study. */
export function summaryCopy(c: CaseSummary, lang: Lang) {
  return lang === 'tr' ? c.tr : c.en;
}
