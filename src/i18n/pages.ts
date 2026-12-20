import type { Lang } from '../consts';

/* ====================================================================
   All page copy, both languages, in one typed place.
   Pages read from here so EN and TR can never drift structurally.
   ==================================================================== */

export interface Meta { title: string; description: string; }
export interface Bullet { label: string; desc?: string; }
export interface Pillar { icon: string; title: string; lead: string; points: string[]; }
export interface Step { no: string; title: string; lead: string; points: string[]; }
export interface Faq { question: string; answer: string; }
export interface ServiceGroup {
  id: string; icon: string; title: string; lead: string;
  items: { name: string; desc: string }[];
}
export interface TeamCopy { role: string; bio: string; }

export const content = {
/* ================================ ENGLISH ================================ */
en: {
  home: {
    meta: {
      title: 'Authority PR for Health Tourism | DeepInsights.studio',
      description:
        'Authority PR, patient intake systems and AI-era search visibility for health tourism clinics. Istanbul-based, working across Türkiye, the UK and the US.',
    } as Meta,
    hero: {
      h1Lead: 'Authority PR for',
      h1Accent: 'health tourism.',
      subA: 'Visibility is temporary.',
      subB: 'Authority compounds.',
      body: 'We position clinics and doctors as trusted, referenced and recognised experts across the digital platforms their international patients actually use.',
      badge: 'Istanbul · London · New York',
    },
    pillarsEyebrow: 'What We Build',
    pillarsTitle: 'Our Authority PR Pillars',
    pillarsLead:
      'Four systems that turn a clinic from an advertiser into a referenced authority — in every market it sells into.',
    pillars: [
      {
        icon: 'shield',
        title: 'Digital Reputation Architecture',
        lead: 'Structured visibility that turns doctors into referenced authorities.',
        points: ['Expert-led content positioning', 'Structured Q&A presence', 'Interview and press frameworks', 'Cross-platform recognition'],
      },
      {
        icon: 'clipboard',
        title: 'Digital Medical Form Systems',
        lead: 'Ending WhatsApp chaos in international patient intake.',
        points: ['Website-integrated medical forms', 'Structured patient data collection', 'Clinic dashboard and tracking', 'Operational clarity across time zones'],
      },
      {
        icon: 'target',
        title: 'High-Converting Landing Pages',
        lead: 'Treatment-specific, market-specific, trust-first.',
        points: ['Campaign-based landing structures', 'Trust-first messaging', 'Treatment-focused clarity', 'Performance-driven UX'],
      },
      {
        icon: 'brain',
        title: 'AI & Search Authority Positioning',
        lead: 'Feeding Google and AI engines with structured expertise signals.',
        points: ['Entity and structured-data strategy', 'Authority-driven profile positioning', 'Search-aligned content distribution', 'Cross-platform credibility signals'],
      },
    ] as Pillar[],

    marketsEyebrow: 'Where We Work',
    marketsTitle: 'Three markets, three different patients',
    marketsLead:
      'A British patient comparing clinics, an American patient weighing cost against insurance, and a Turkish patient choosing between local specialists are not the same audience. We build the positioning for each one separately.',
    markets: [
      { label: 'Türkiye', desc: 'Domestic authority building for specialists competing on reputation rather than price.' },
      { label: 'United Kingdom', desc: 'NHS waiting-list alternatives — regulatory-aware messaging that leads with credentials and aftercare.' },
      { label: 'United States', desc: 'Cost-versus-quality positioning for patients travelling for procedures their insurance will not cover.' },
    ],

    istanbulEyebrow: 'Istanbul Based, Globally Minded',
    istanbulTitle: 'Where East Meets West',
    istanbulBody1:
      "Based in Istanbul — the city that most of the world's health tourism actually runs through — we see how international patients evaluate clinics before they ever make contact.",
    istanbulBody2:
      'That vantage point lets us offer senior strategic thinking at a sensible rate, for clients across Türkiye, Europe, the United Kingdom and North America.',
    istanbulStatNum: '10+',
    istanbulStatLabel: 'Years of experience',

    processEyebrow: 'Our Process',
    processTitle: 'The Authority Framework',
    processLead: 'A structured system designed to turn visibility into durable digital authority.',
    steps: [
      {
        no: '01', title: 'Authority Mapping',
        lead: "Understanding the clinic's expertise, positioning gaps and digital footprint.",
        points: ['Reputation audit', 'Platform visibility analysis', 'Search and AI presence evaluation', 'Patient perception mapping'],
      },
      {
        no: '02', title: 'Strategic Positioning',
        lead: 'Designing how the clinic should be perceived in each target market.',
        points: ['Expert narrative development', 'Messaging hierarchy', 'Q&A architecture', 'Market-specific positioning'],
      },
      {
        no: '03', title: 'Authority Activation',
        lead: 'Executing the structured visibility systems.',
        points: ['Medical form infrastructure', 'Landing page ecosystems', 'Strategic platform engagement', 'AI-aligned content indexing'],
      },
    ] as Step[],

    philosophyEyebrow: 'Our Philosophy',
    philosophyTitle: "People don't buy procedures. They buy meaning.",
    philosophyQuote: "A café doesn't sell coffee. It sells conversation, comfort and shared moments.",
    philosophyBody1:
      'Health tourism works the same way. Patients do not buy a procedure — they buy trust, safety, confidence and transformation.',
    philosophyBody2:
      'This is where insight lives. Understanding what people are actually looking for is what lets us write messages that land.',
    philosophyValues: [
      { label: 'Trust', desc: 'The foundation of every healthcare decision' },
      { label: 'Safety', desc: 'Peace of mind across borders' },
      { label: 'Confidence', desc: 'In expertise and in outcomes' },
      { label: 'Transformation', desc: 'Beyond the physical change' },
    ] as Bullet[],

    focusEyebrow: 'Our Focus',
    focusTitle: 'Built for health tourism brands',
    focusLead:
      'We understand the specific problem: trust has to be established across a border, in a second language, before anyone books a flight.',
    focusPoints: [
      'Patient trust and perception analysis',
      'International patient communication',
      'Ethical, evidence-led messaging',
      'Clinic differentiation in saturated markets',
      'Strategy aligned with medical credibility',
      'Multi-market campaign architecture',
    ],

    techEyebrow: 'Technology',
    techTitle: 'Strategy powered by technology',
    techLead: 'Technology is not decoration. It is leverage.',
    tech: [
      { label: 'AI Automations', desc: 'Workflows that remove manual follow-up' },
      { label: 'Custom Tools', desc: 'Built around how your clinic actually works' },
      { label: 'WordPress Systems', desc: 'Flexible sites your team can run' },
      { label: 'CRM Logic', desc: 'Every enquiry tracked to outcome' },
    ] as Bullet[],

    partnersEyebrow: 'Trusted By',
    partnersTitle: 'Partners & Collaborators',

    fitEyebrow: 'Fit',
    fitYesTitle: 'Who this is for',
    fitYes: [
      'Doctors seeking recognised expert status in their field',
      'Clinics in health tourism and aesthetic procedures',
      'Teams tired of generic marketing that does not differentiate',
      'Healthcare brands wanting positioning, not just ads',
      'Professionals who understand that authority compounds',
    ],
    fitNoTitle: 'Who this is not for',
    fitNo: [
      'Practices looking for a quick marketing fix',
      'Anyone wanting cheap, template-based campaigns',
      'Clinics measured only on short-term ad spend ROI',
      'Teams expecting results without a strategy',
      'Organisations unwilling to invest in long-term authority',
    ],

    faqEyebrow: 'FAQ',
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      {
        question: 'What is Authority PR for doctors?',
        answer:
          'Authority PR is a structured positioning system that moves a doctor from being merely visible to being referenced — by patients, by search engines and by AI assistants. Rather than buying attention, it builds the content, structured data and cross-platform credibility signals that make a clinician recognisable as an expert.',
      },
      {
        question: 'How is this different from traditional medical marketing?',
        answer:
          'Traditional medical marketing rents attention: the moment the ad budget stops, the visibility stops with it. Authority PR builds an asset you own. Visibility is temporary; authority compounds.',
      },
      {
        question: 'What are digital medical form systems?',
        answer:
          'They replace WhatsApp-based intake with structured, website-integrated patient data collection — including clinic dashboards, workflow tracking and operational reporting. Not a contact form: complete intake infrastructure that works across time zones.',
      },
      {
        question: 'Which markets do you work in?',
        answer:
          'We work with clinics and doctors serving patients in Türkiye, the United Kingdom and the United States, and we build separate positioning for each. We operate in English and Turkish.',
      },
      {
        question: 'Who is this service for?',
        answer:
          'Doctors and medical clinics that want to be recognised as authorities rather than seen as advertisers. It fits specialists in health tourism, aesthetic and cosmetic surgery, dental care, hair restoration and other high-trust fields.',
      },
      {
        question: 'How long does it take to see results?',
        answer:
          'Authority building compounds. Core infrastructure — forms, landing pages, structured data — is typically live within weeks. Search and AI visibility improvements generally begin to show at two to three months, with meaningful compounding over six to twelve.',
      },
      {
        question: 'Do you work with clinics outside health tourism?',
        answer:
          'Occasionally, where the problem is the same: a high-trust service that has to be sold before it can be experienced. Health tourism is our focus because that is where the trust gap is widest.',
      },
    ] as Faq[],

    finalCtaTitle: 'Before you advertise — get direction.',
    finalCtaBody: "Tell us about your clinic, your markets and your goals. We'll tell you honestly whether we can help.",
  },

  about: {
    meta: {
      title: 'About Our Health Tourism Studio | DeepInsights.studio',
      description:
        'An Istanbul-based communications studio for health tourism. Meet the team behind our authority positioning, SEO and patient intake work for clinics worldwide.',
    } as Meta,
    heroEyebrow: 'About Us',
    heroH1Lead: 'Where insight becomes',
    heroH1Accent: 'direction.',
    heroBody: 'At DeepInsights.studio we start from the same premise every time: effective communication begins with understanding.',

    missionTitle: 'Our Mission',
    missionBody: [
      'Proper market research is usually expensive, slow and out of reach for the independent clinics and specialists who need it most. We exist to change that.',
      'Our mission is to deliver clear, actionable insight that bridges the gap between data and execution. We research treatments, services and patient perception to uncover what actually drives a decision to travel for care.',
      'From that insight we build communication strategies, value propositions and positioning directions that let a clinic speak with clarity in every market it serves.',
    ],
    missionCards: [
      { label: 'Clear Insights', desc: 'Actionable and accessible' },
      { label: 'Strategic Focus', desc: 'Precision over volume' },
      { label: 'Sustainable Growth', desc: 'Compounding, not campaign-bound' },
      { label: 'Authentic Voice', desc: 'True to your clinic' },
    ] as Bullet[],

    teamEyebrow: 'Our Team',
    teamTitle: 'The people behind DeepInsights',
    teamLead:
      'A small senior team. Every engagement is run by the people listed here — not handed to juniors after the pitch.',
    team: {
      'esat-piroglu': {
        role: 'Founder & Strategy Director',
        bio: "Esat leads positioning and communication strategy. Over ten years in digital marketing, with a bachelor's degree in business administration and a master's in marketing communication, he has spent the last several years focused specifically on how international patients choose a clinic.",
      },
      'emirhan-oz': {
        role: 'Growth Systems Architect',
        bio: 'Emirhan builds the infrastructure behind the strategy: patient intake systems, CRM logic, marketing automation and the reporting that shows which enquiries actually became patients.',
      },
      'kadir-tuncel': {
        role: 'Senior SEO Specialist',
        bio: 'Kadir runs technical and international SEO — structured data, multi-market site architecture, and the entity work that determines whether an AI assistant names your clinic when a patient asks for a recommendation.',
      },
    } as Record<string, TeamCopy>,

    istanbulEyebrow: 'Istanbul Based, Globally Minded',
    istanbulTitle: 'Where East Meets West',
    istanbulBody: [
      "Istanbul is not an incidental location for this work. It is the city a very large share of the world's medical travel passes through, which means we see how international patients compare clinics long before anyone fills in a form.",
      'Our location lets us offer senior strategic thinking at a sensible rate, serving clients across Türkiye, the United Kingdom, the United States and continental Europe.',
    ],

    methodEyebrow: 'Our Approach',
    methodTitle: 'What makes us different',
    methodCards: [
      {
        title: 'Unlike conventional agencies',
        body: 'Agencies that run on templates produce clinics that sound identical. We treat each engagement as its own problem and align the strategy with how that specific clinic earns trust.',
      },
      {
        title: 'Our guiding principle',
        body: 'From insight discovery through to execution, one idea runs underneath everything: strategy adds meaning, and meaning creates results.',
      },
      {
        title: 'A fresh perspective',
        body: 'Health tourism marketing too often skips strategy entirely and goes straight to ad spend. With DeepInsights.studio a clinic gets a roadmap to durable authority, not just another campaign.',
      },
    ],
    ctaTitle: 'Ready to get started?',
    ctaBody: "Let's discuss how insight-led communication can change how your clinic is perceived.",
  },

  services: {
    meta: {
      title: 'Services for Health Tourism Clinics | DeepInsights',
      description:
        'Insight and research, strategy and positioning, execution and systems — authority PR, international SEO and patient intake for health tourism clinics.',
    } as Meta,
    heroEyebrow: 'Our Services',
    heroH1Lead: 'From insight to',
    heroH1Accent: 'impact.',
    heroBody:
      'A structured approach that keeps every action grounded in understanding. We do not just execute — we work out what is true first, then act on it.',
    groups: [
      {
        id: 'insight-research', icon: 'search',
        title: 'Insight & Research',
        lead: 'We work out how your market, your competitors and your patients actually see you.',
        items: [
          { name: 'Market & Competitor Analysis', desc: 'Where your clinic genuinely stands against the clinics a patient is also looking at.' },
          { name: 'Patient Perception Research', desc: 'What international patients believe about your clinic, your city and your country — and what changes their mind.' },
          { name: 'Value Proposition Discovery', desc: 'Identifying and articulating what makes your offer defensibly different.' },
          { name: 'Human-Centred Insight', desc: 'Going past the dashboard to the motivations behind the behaviour.' },
        ],
      },
      {
        id: 'strategy-positioning', icon: 'target',
        title: 'Strategy & Positioning',
        lead: 'We translate insight into a clear direction you can brief anyone against.',
        items: [
          { name: 'Brand Positioning', desc: "Your defensible place in the market and in a patient's shortlist." },
          { name: 'Communication Strategy', desc: 'A coherent plan for how your clinic speaks, in each market and each language.' },
          { name: 'Messaging Frameworks', desc: 'Structured guidelines so every page, ad and consultant says the same thing.' },
          { name: 'Go-to-Market Direction', desc: 'A sequenced roadmap for entering the UK, US or domestic market.' },
        ],
      },
      {
        id: 'execution-systems', icon: 'cog',
        title: 'Execution & Systems',
        lead: 'We build and run the systems that make the strategy real.',
        items: [
          { name: 'Authority PR & Reputation', desc: 'Expert positioning, structured Q&A presence and cross-platform credibility.' },
          { name: 'International & Technical SEO', desc: 'Structured data, hreflang, site architecture and entity work across markets.' },
          { name: 'Medical Form & Intake Systems', desc: 'Website-integrated intake, clinic dashboards and workflow tracking.' },
          { name: 'Landing Pages & Paid Media', desc: 'Treatment-specific pages and campaigns on Google, Meta and TikTok.' },
          { name: 'Websites & WordPress Builds', desc: 'Fast, accessible sites your own team can maintain.' },
          { name: 'AI Automations & Tooling', desc: 'Automated follow-up, routing and reporting that frees up coordinators.' },
        ],
      },
    ] as ServiceGroup[],
    techEyebrow: 'Technology',
    techTitle: 'Powered by modern technology',
    techLead: 'We use AI, automation and custom tooling to deliver work that scales without adding headcount.',
    techItems: ['AI Integration', 'Automation', 'Custom Development', 'Analytics'],
    ctaTitle: 'Ready to transform how your clinic is perceived?',
    ctaBody: "Let's work out which of these you actually need.",
  },

  cases: {
    meta: {
      title: 'Case Studies | Health Tourism Websites & SEO',
      description:
        'Selected work from DeepInsights.studio: health tourism websites, patient intake systems and search visibility for clinics and doctors.',
    } as Meta,
    heroEyebrow: 'Case studies',
    heroH1Lead: 'The work, in',
    heroH1Accent: 'full.',
    heroBody:
      'Fewer projects, explained properly. Each one shows the brief, the decisions and what the client ended up with.',
    empty: 'No case studies published yet.',
    readCase: 'Read the case study',
  },

  insights: {
    meta: {
      title: 'Insights on Health Tourism Marketing | DeepInsights',
      description:
        'Practical writing on authority PR, patient intake systems, AI search visibility and landing pages for health tourism clinics and doctors.',
    } as Meta,
    heroEyebrow: 'Insights',
    heroH1Lead: 'Thinking, written',
    heroH1Accent: 'down.',
    heroBody:
      'What we have learned building authority for clinics and doctors — written for the people doing the work, not for a content calendar.',
    empty: 'No articles yet. Check back shortly.',
    allTopics: 'All topics',
  },

  contact: {
    meta: {
      title: 'Contact — Request a Strategy Call | DeepInsights',
      description:
        'Start the conversation. Contact DeepInsights.studio for strategic consultation on authority PR, international SEO and patient intake systems for health tourism clinics.',
    } as Meta,
    heroEyebrow: 'Get in Touch',
    heroH1Lead: "Let's start a",
    heroH1Accent: 'conversation.',
    heroBody:
      'Tell us about your clinic, the markets you want to reach and what is currently not working. We will tell you honestly whether we are the right fit.',
    formTitle: 'Send us a message',
    infoTitle: 'Contact information',
    emailLabel: 'Email',
    locationLabel: 'Location',
    hoursLabel: 'Office hours',
    hoursValue: 'Monday–Friday, 09:00–18:00 (GMT+3)',
    languagesLabel: 'Languages',
    languagesValue: 'English, Turkish',
    nextTitle: 'What happens next?',
    nextSteps: [
      'We read your message and reply within one business day',
      'We schedule a discovery call at a time that works in your time zone',
      'We discuss your markets, your constraints and whether we can help',
      'If it is a fit, we send a tailored proposal',
    ],
  },
},

/* ================================ TÜRKÇE ================================ */
tr: {
  home: {
    meta: {
      title: 'Sağlık Turizmi İletişim Ajansı | DeepInsights.studio',
      description:
        'Sağlık turizmi klinikleri için otorite PR, hasta kayıt sistemleri ve yapay zekâ çağına uygun arama görünürlüğü. İstanbul merkezli; Türkiye, İngiltere ve ABD pazarlarında.',
    } as Meta,
    hero: {
      h1Lead: 'Sağlık turizmi için',
      h1Accent: 'otorite PR.',
      subA: 'Görünürlük geçicidir.',
      subB: 'Otorite birikir.',
      body: 'Klinikleri ve hekimleri, uluslararası hastalarının gerçekten kullandığı dijital platformlarda güvenilir ve referans gösterilen uzmanlar olarak konumlandırıyoruz.',
      badge: 'İstanbul · Londra · New York',
    },
    pillarsEyebrow: 'Ne İnşa Ediyoruz',
    pillarsTitle: 'Otorite PR Sütunlarımız',
    pillarsLead:
      'Bir kliniği reklam verenden referans gösterilen otoriteye dönüştüren dört sistem — hizmet verdiği her pazarda.',
    pillars: [
      {
        icon: 'shield',
        title: 'Dijital İtibar Mimarisi',
        lead: 'Hekimleri referans gösterilen otoritelere dönüştüren yapılandırılmış görünürlük.',
        points: ['Uzman odaklı içerik konumlandırma', 'Yapılandırılmış soru-cevap varlığı', 'Röportaj ve basın çerçeveleri', 'Platformlar arası tanınırlık'],
      },
      {
        icon: 'clipboard',
        title: 'Dijital Medikal Form Sistemleri',
        lead: 'Uluslararası hasta kaydındaki WhatsApp kaosunu bitiriyoruz.',
        points: ['Siteye entegre medikal formlar', 'Yapılandırılmış hasta verisi toplama', 'Klinik paneli ve takip', 'Saat dilimleri arası operasyonel netlik'],
      },
      {
        icon: 'target',
        title: 'Yüksek Dönüşümlü Açılış Sayfaları',
        lead: 'Tedaviye ve pazara özel, güven öncelikli.',
        points: ['Kampanya bazlı açılış yapıları', 'Güven öncelikli mesaj kurgusu', 'Tedavi odaklı netlik', 'Performans odaklı kullanıcı deneyimi'],
      },
      {
        icon: 'brain',
        title: 'Yapay Zekâ ve Arama Otoritesi',
        lead: "Google'ı ve yapay zekâ motorlarını yapılandırılmış uzmanlık sinyalleriyle besliyoruz.",
        points: ['Varlık (entity) ve yapılandırılmış veri stratejisi', 'Otorite odaklı profil konumlandırma', 'Aramaya uyumlu içerik dağıtımı', 'Platformlar arası güvenilirlik sinyalleri'],
      },
    ] as Pillar[],

    marketsEyebrow: 'Nerede Çalışıyoruz',
    marketsTitle: 'Üç pazar, üç farklı hasta',
    marketsLead:
      'Klinik karşılaştıran bir İngiliz hasta, maliyeti sigortasıyla tartan bir Amerikalı hasta ve yerel uzmanlar arasında seçim yapan bir Türk hasta aynı kitle değildir. Her biri için konumlandırmayı ayrı kuruyoruz.',
    markets: [
      { label: 'Türkiye', desc: 'Fiyat üzerinden değil itibar üzerinden rekabet eden uzmanlar için yurt içi otorite inşası.' },
      { label: 'İngiltere', desc: 'NHS bekleme listelerine alternatif — mevzuata hâkim, diploma ve takip bakımını öne çıkaran bir dil.' },
      { label: 'Amerika', desc: 'Sigortasının karşılamadığı işlemler için seyahat eden hastalara yönelik maliyet–kalite konumlandırması.' },
    ],

    istanbulEyebrow: 'İstanbul Merkezli, Global Bakışlı',
    istanbulTitle: "Doğu'nun Batı'yla Buluştuğu Yer",
    istanbulBody1:
      'Merkezimiz İstanbul — dünyadaki sağlık turizminin büyük bölümünün fiilen içinden geçtiği şehir. Bu bize uluslararası hastaların klinikleri daha ilk temas kurmadan nasıl değerlendirdiğini görme imkânı veriyor.',
    istanbulBody2:
      "Bu konum, Türkiye, Avrupa, İngiltere ve Kuzey Amerika'daki müşterilerimize kıdemli stratejik düşünceyi makul bir bütçeyle sunmamızı sağlıyor.",
    istanbulStatNum: '10+',
    istanbulStatLabel: 'Yıllık deneyim',

    processEyebrow: 'Sürecimiz',
    processTitle: 'Otorite Çerçevesi',
    processLead: 'Görünürlüğü kalıcı dijital otoriteye dönüştürmek için tasarlanmış yapılandırılmış bir sistem.',
    steps: [
      {
        no: '01', title: 'Otorite Haritalama',
        lead: 'Kliniğin uzmanlığını, konumlandırma boşluklarını ve dijital ayak izini anlamak.',
        points: ['İtibar denetimi', 'Platform görünürlük analizi', 'Arama ve yapay zekâ varlığı değerlendirmesi', 'Hasta algısı haritalaması'],
      },
      {
        no: '02', title: 'Stratejik Konumlandırma',
        lead: 'Kliniğin her hedef pazarda nasıl algılanması gerektiğini tasarlamak.',
        points: ['Uzman anlatısının geliştirilmesi', 'Mesaj hiyerarşisi', 'Soru-cevap mimarisi', 'Pazara özel konumlandırma'],
      },
      {
        no: '03', title: 'Otorite Aktivasyonu',
        lead: 'Yapılandırılmış görünürlük sistemlerini hayata geçirmek.',
        points: ['Medikal form altyapısı', 'Açılış sayfası ekosistemi', 'Stratejik platform etkileşimi', 'Yapay zekâya uyumlu içerik indeksleme'],
      },
    ] as Step[],

    philosophyEyebrow: 'Felsefemiz',
    philosophyTitle: 'İnsanlar işlem satın almaz. Anlam satın alır.',
    philosophyQuote: 'Bir kafe kahve satmaz. Sohbet, konfor ve paylaşılan anlar satar.',
    philosophyBody1:
      'Sağlık turizmi de aynı şekilde işler. Hasta bir işlem satın almaz — güven, güvenlik, özgüven ve dönüşüm satın alır.',
    philosophyBody2:
      'İçgörü tam da burada yaşar. İnsanların gerçekte ne aradığını anlamak, yerine oturan mesajlar yazabilmemizi sağlar.',
    philosophyValues: [
      { label: 'Güven', desc: 'Her sağlık kararının temeli' },
      { label: 'Güvenlik', desc: 'Sınır ötesinde içi rahat olmak' },
      { label: 'Özgüven', desc: 'Uzmanlığa ve sonuca duyulan inanç' },
      { label: 'Dönüşüm', desc: 'Fiziksel değişimin ötesinde' },
    ] as Bullet[],

    focusEyebrow: 'Odağımız',
    focusTitle: 'Sağlık turizmi markaları için kurgulandı',
    focusLead:
      'Problemin tam olarak ne olduğunu biliyoruz: güvenin, bir sınırın ötesinde ve çoğu zaman ikinci bir dilde, daha uçak bileti alınmadan kurulması gerekiyor.',
    focusPoints: [
      'Hasta güveni ve algı analizi',
      'Uluslararası hasta iletişimi',
      'Etik ve kanıta dayalı mesaj kurgusu',
      'Doymuş pazarlarda klinik farklılaşması',
      'Tıbbi güvenilirlikle uyumlu strateji',
      'Çok pazarlı kampanya mimarisi',
    ],

    techEyebrow: 'Teknoloji',
    techTitle: 'Teknolojiyle güçlendirilmiş strateji',
    techLead: 'Teknoloji süs değildir. Kaldıraçtır.',
    tech: [
      { label: 'Yapay Zekâ Otomasyonları', desc: 'Manuel takibi ortadan kaldıran akışlar' },
      { label: 'Özel Araçlar', desc: 'Kliniğinizin gerçek işleyişine göre kurgulanmış' },
      { label: 'WordPress Sistemleri', desc: 'Ekibinizin kendi yönetebileceği esnek siteler' },
      { label: 'CRM Mantığı', desc: 'Her talebin sonuca kadar takibi' },
    ] as Bullet[],

    partnersEyebrow: 'Birlikte Çalıştıklarımız',
    partnersTitle: 'İş Ortakları ve İş Birlikleri',

    fitEyebrow: 'Uygunluk',
    fitYesTitle: 'Kimler için uygun',
    fitYes: [
      'Alanında tanınan uzman konumu hedefleyen hekimler',
      'Sağlık turizmi ve estetik işlemlerde faaliyet gösteren klinikler',
      'Farklılaşmayan jenerik pazarlamadan yorulmuş ekipler',
      'Sadece reklam değil, konumlandırma isteyen sağlık markaları',
      'Otoritenin zamanla biriktiğini bilen profesyoneller',
    ],
    fitNoTitle: 'Kimler için uygun değil',
    fitNo: [
      'Hızlı pazarlama çözümü arayan işletmeler',
      'Ucuz, şablon bazlı kampanya isteyenler',
      'Yalnızca kısa vadeli reklam getirisine bakan klinikler',
      'Strateji olmadan sonuç bekleyen ekipler',
      'Uzun vadeli otoriteye yatırım yapmak istemeyen kurumlar',
    ],

    faqEyebrow: 'SSS',
    faqTitle: 'Sıkça Sorulan Sorular',
    faqs: [
      {
        question: 'Hekimler için otorite PR nedir?',
        answer:
          'Otorite PR, bir hekimi yalnızca görünür olmaktan çıkarıp referans gösterilen bir isme dönüştüren yapılandırılmış bir konumlandırma sistemidir — hastalar, arama motorları ve yapay zekâ asistanları nezdinde. Dikkat satın almak yerine, bir hekimi uzman olarak tanınır kılan içerik, yapılandırılmış veri ve platformlar arası güvenilirlik sinyallerini inşa eder.',
      },
      {
        question: 'Bu, geleneksel medikal pazarlamadan nasıl farklı?',
        answer:
          'Geleneksel medikal pazarlama dikkati kiralar: reklam bütçesi durduğu anda görünürlük de durur. Otorite PR ise sahip olduğunuz bir varlık inşa eder. Görünürlük geçicidir; otorite birikir.',
      },
      {
        question: 'Dijital medikal form sistemleri nedir?',
        answer:
          'WhatsApp üzerinden yürüyen hasta kaydının yerine, siteye entegre ve yapılandırılmış bir veri toplama düzeni kurar — klinik paneli, iş akışı takibi ve operasyonel raporlama dahil. Bir iletişim formu değil; saat dilimleri arasında çalışan eksiksiz bir kayıt altyapısıdır.',
      },
      {
        question: 'Hangi pazarlarda çalışıyorsunuz?',
        answer:
          "Türkiye, İngiltere ve Amerika Birleşik Devletleri'ndeki hastalara hizmet veren klinikler ve hekimlerle çalışıyoruz ve her pazar için ayrı bir konumlandırma kuruyoruz. İngilizce ve Türkçe çalışıyoruz.",
      },
      {
        question: 'Bu hizmet kimler için?',
        answer:
          'Reklam veren olarak görülmek yerine otorite olarak tanınmak isteyen hekimler ve klinikler için. Sağlık turizmi, estetik ve plastik cerrahi, diş tedavisi, saç ekimi gibi güvenin belirleyici olduğu alanlara uygundur.',
      },
      {
        question: 'Sonuçları görmek ne kadar sürer?',
        answer:
          'Otorite inşası birikerek ilerler. Temel altyapı — formlar, açılış sayfaları, yapılandırılmış veri — genellikle birkaç hafta içinde devreye girer. Arama ve yapay zekâ görünürlüğündeki iyileşmeler çoğunlukla ikinci–üçüncü ayda belirmeye başlar; asıl birikim altı–on iki ayda görülür.',
      },
      {
        question: 'Sağlık turizmi dışındaki kliniklerle çalışıyor musunuz?',
        answer:
          'Problem aynıysa zaman zaman evet: deneyimlenmeden önce satılması gereken, güvene dayalı bir hizmet. Sağlık turizmine odaklanmamızın sebebi, güven açığının en geniş olduğu alan olması.',
      },
    ] as Faq[],

    finalCtaTitle: 'Reklam vermeden önce — yön belirleyin.',
    finalCtaBody: 'Kliniğinizi, hedef pazarlarınızı ve beklentinizi anlatın. Size yardımcı olup olamayacağımızı açıkça söyleyelim.',
  },

  about: {
    meta: {
      title: 'Hakkımızda ve Ekibimiz | DeepInsights.studio',
      description:
        'Sağlık turizmi alanında çalışan İstanbul merkezli bir iletişim stüdyosu. Klinikler için otorite konumlandırma, SEO ve hasta kayıt sistemleri kuran ekibimizle tanışın.',
    } as Meta,
    heroEyebrow: 'Hakkımızda',
    heroH1Lead: 'İçgörünün yöne dönüştüğü',
    heroH1Accent: 'yer.',
    heroBody: 'DeepInsights.studio olarak her işe aynı varsayımla başlıyoruz: etkili iletişim, anlamakla başlar.',

    missionTitle: 'Misyonumuz',
    missionBody: [
      'Doğru düzgün pazar araştırması genellikle pahalı, yavaş ve ona en çok ihtiyaç duyan bağımsız klinikler ile uzmanlar için erişilmezdir. Biz bunu değiştirmek için varız.',
      'Misyonumuz, veri ile uygulama arasındaki boşluğu kapatan net ve uygulanabilir içgörüler üretmek. Tedavileri, hizmetleri ve hasta algısını araştırarak bir insanı tedavi için yurt dışına gitmeye iten gerçek nedenleri ortaya çıkarıyoruz.',
      'Bu içgörüden yola çıkarak, bir kliniğin hizmet verdiği her pazarda net bir dille konuşmasını sağlayan iletişim stratejileri, değer önerileri ve konumlandırma yönleri kuruyoruz.',
    ],
    missionCards: [
      { label: 'Net İçgörüler', desc: 'Uygulanabilir ve erişilebilir' },
      { label: 'Stratejik Odak', desc: 'Hacim değil isabet' },
      { label: 'Sürdürülebilir Büyüme', desc: 'Kampanyaya değil birikime dayalı' },
      { label: 'Otantik Ses', desc: 'Kliniğinize sadık' },
    ] as Bullet[],

    teamEyebrow: 'Ekibimiz',
    teamTitle: "DeepInsights'ın arkasındaki ekip",
    teamLead:
      'Küçük ve kıdemli bir ekip. Her proje burada adı geçen kişiler tarafından yürütülür — sunumdan sonra juniorlara devredilmez.',
    team: {
      'esat-piroglu': {
        role: 'Kurucu ve Strateji Direktörü',
        bio: 'Esat, konumlandırma ve iletişim stratejisini yönetiyor. Dijital pazarlamada on yılı aşkın deneyimi, işletme lisansı ve pazarlama iletişimi yüksek lisansı var. Son yıllarını özellikle uluslararası hastaların bir kliniği nasıl seçtiği üzerine çalışarak geçirdi.',
      },
      'emirhan-oz': {
        role: 'Büyüme Sistemleri Mimarı',
        bio: 'Emirhan, stratejinin arkasındaki altyapıyı kuruyor: hasta kayıt sistemleri, CRM mantığı, pazarlama otomasyonu ve hangi talebin gerçekten hastaya dönüştüğünü gösteren raporlama.',
      },
      'kadir-tuncel': {
        role: 'Kıdemli SEO Uzmanı',
        bio: "Kadir, teknik ve uluslararası SEO'yu yürütüyor — yapılandırılmış veri, çok pazarlı site mimarisi ve bir hasta yapay zekâ asistanına öneri sorduğunda kliniğinizin adının geçip geçmeyeceğini belirleyen varlık (entity) çalışması.",
      },
    } as Record<string, TeamCopy>,

    istanbulEyebrow: 'İstanbul Merkezli, Global Bakışlı',
    istanbulTitle: "Doğu'nun Batı'yla Buluştuğu Yer",
    istanbulBody: [
      'İstanbul bu iş için tesadüfi bir konum değil. Dünyadaki tıbbi seyahatin çok büyük bir bölümünün içinden geçtiği şehir burası; bu da uluslararası hastaların daha hiçbir form doldurmadan klinikleri nasıl karşılaştırdığını görmemizi sağlıyor.',
      "Konumumuz, Türkiye, İngiltere, Amerika Birleşik Devletleri ve kıta Avrupası'ndaki müşterilerimize kıdemli stratejik düşünceyi makul bir bütçeyle sunmamıza imkân veriyor.",
    ],

    methodEyebrow: 'Yaklaşımımız',
    methodTitle: 'Bizi farklı kılan ne',
    methodCards: [
      {
        title: 'Alışılmış ajanslardan farklı olarak',
        body: 'Şablonla çalışan ajanslar birbirinin aynı sesle konuşan klinikler üretir. Biz her projeyi kendine özgü bir problem olarak ele alır, stratejiyi o kliniğin güveni nasıl kazandığıyla hizalarız.',
      },
      {
        title: 'Temel ilkemiz',
        body: 'İçgörünün keşfinden uygulamaya kadar her şeyin altında tek bir fikir var: strateji anlam katar, anlam da sonuç üretir.',
      },
      {
        title: 'Taze bir bakış',
        body: 'Sağlık turizmi pazarlaması çoğu zaman stratejiyi tamamen atlayıp doğrudan reklam bütçesine geçiyor. DeepInsights.studio ile bir klinik yalnızca bir kampanya değil, kalıcı otoriteye giden bir yol haritası edinir.',
      },
    ],
    ctaTitle: 'Başlamaya hazır mısınız?',
    ctaBody: 'İçgörü odaklı iletişimin kliniğinizin algısını nasıl değiştirebileceğini konuşalım.',
  },

  services: {
    meta: {
      title: 'Sağlık Turizmi Hizmetlerimiz | DeepInsights.studio',
      description:
        'İçgörü ve araştırma, strateji ve konumlandırma, uygulama ve sistemler — sağlık turizmi klinikleri için otorite PR, uluslararası SEO ve hasta kayıt altyapısı.',
    } as Meta,
    heroEyebrow: 'Hizmetlerimiz',
    heroH1Lead: 'İçgörüden',
    heroH1Accent: 'etkiye.',
    heroBody:
      'Her adımı anlamaya dayandıran yapılandırılmış bir yaklaşım. Yalnızca uygulamıyoruz — önce neyin doğru olduğunu tespit ediyor, sonra ona göre hareket ediyoruz.',
    groups: [
      {
        id: 'icgoru-arastirma', icon: 'search',
        title: 'İçgörü ve Araştırma',
        lead: 'Pazarınızın, rakiplerinizin ve hastalarınızın sizi gerçekte nasıl gördüğünü ortaya çıkarıyoruz.',
        items: [
          { name: 'Pazar ve Rakip Analizi', desc: 'Hastanın aynı anda baktığı kliniklerin karşısında gerçekte nerede durduğunuz.' },
          { name: 'Hasta Algısı Araştırması', desc: 'Uluslararası hastaların kliniğiniz, şehriniz ve ülkeniz hakkında ne düşündüğü — ve bu düşünceyi neyin değiştirdiği.' },
          { name: 'Değer Önerisi Keşfi', desc: 'Teklifinizi savunulabilir biçimde farklı kılan şeyi tespit etmek ve ifade etmek.' },
          { name: 'İnsan Odaklı İçgörü', desc: 'Panonun ötesine geçip davranışın arkasındaki motivasyona bakmak.' },
        ],
      },
      {
        id: 'strateji-konumlandirma', icon: 'target',
        title: 'Strateji ve Konumlandırma',
        lead: 'İçgörüyü, herkese brief verebileceğiniz net bir yöne çeviriyoruz.',
        items: [
          { name: 'Marka Konumlandırma', desc: 'Pazardaki ve hastanın kısa listesindeki savunulabilir yeriniz.' },
          { name: 'İletişim Stratejisi', desc: 'Kliniğinizin her pazarda ve her dilde nasıl konuşacağına dair bütünlüklü bir plan.' },
          { name: 'Mesaj Çerçeveleri', desc: 'Her sayfanın, reklamın ve danışmanın aynı şeyi söylemesini sağlayan yapılandırılmış kılavuzlar.' },
          { name: 'Pazara Giriş Yönü', desc: 'İngiltere, ABD veya yurt içi pazara giriş için sıralı bir yol haritası.' },
        ],
      },
      {
        id: 'uygulama-sistemler', icon: 'cog',
        title: 'Uygulama ve Sistemler',
        lead: 'Stratejiyi gerçeğe dönüştüren sistemleri kuruyor ve işletiyoruz.',
        items: [
          { name: 'Otorite PR ve İtibar', desc: 'Uzman konumlandırma, yapılandırılmış soru-cevap varlığı ve platformlar arası güvenilirlik.' },
          { name: 'Uluslararası ve Teknik SEO', desc: 'Yapılandırılmış veri, hreflang, site mimarisi ve pazarlar arası varlık (entity) çalışması.' },
          { name: 'Medikal Form ve Kayıt Sistemleri', desc: 'Siteye entegre hasta kaydı, klinik panelleri ve iş akışı takibi.' },
          { name: 'Açılış Sayfaları ve Reklam', desc: "Tedaviye özel sayfalar ve Google, Meta, TikTok'ta kampanyalar." },
          { name: 'Web Siteleri ve WordPress', desc: 'Kendi ekibinizin yönetebileceği hızlı ve erişilebilir siteler.' },
          { name: 'Yapay Zekâ Otomasyonları', desc: 'Koordinatörlerin yükünü alan otomatik takip, yönlendirme ve raporlama.' },
        ],
      },
    ] as ServiceGroup[],
    techEyebrow: 'Teknoloji',
    techTitle: 'Modern teknolojiyle güçlendirildi',
    techLead: 'Ekip büyütmeden ölçeklenen bir iş çıkarmak için yapay zekâ, otomasyon ve özel araçlar kullanıyoruz.',
    techItems: ['Yapay Zekâ Entegrasyonu', 'Otomasyon', 'Özel Geliştirme', 'Analitik'],
    ctaTitle: 'Kliniğinizin algısını değiştirmeye hazır mısınız?',
    ctaBody: 'Bunlardan hangisine gerçekten ihtiyacınız olduğunu birlikte tespit edelim.',
  },

  cases: {
    meta: {
      title: 'Vaka Çalışmaları | Sağlık Turizmi Siteleri ve SEO',
      description:
        'DeepInsights.studio\u2019dan seçilmiş işler: klinikler ve hekimler için sağlık turizmi web siteleri, hasta kayıt sistemleri ve arama görünürlüğü.',
    } as Meta,
    heroEyebrow: 'Vaka çalışmaları',
    heroH1Lead: 'İşin',
    heroH1Accent: 'tamamı.',
    heroBody:
      'Az sayıda proje, düzgün anlatılmış. Her biri brief\u2019i, alınan kararları ve müşterinin elinde ne kaldığını gösteriyor.',
    empty: 'Henüz yayımlanmış vaka çalışması yok.',
    readCase: 'Vaka çalışmasını oku',
  },

  insights: {
    meta: {
      title: 'Sağlık Turizmi Pazarlaması İçgörüleri | DeepInsights',
      description:
        'Sağlık turizmi klinikleri ve hekimleri için otorite PR, hasta kayıt sistemleri, yapay zekâ çağında arama görünürlüğü ve açılış sayfaları üzerine uygulamaya dönük yazılar.',
    } as Meta,
    heroEyebrow: 'İçgörüler',
    heroH1Lead: 'Düşündüklerimizi',
    heroH1Accent: 'yazıyoruz.',
    heroBody:
      'Klinikler ve hekimler için otorite inşa ederken öğrendiklerimiz — içerik takvimi doldurmak için değil, işi yapanlar için yazıldı.',
    empty: 'Henüz yazı yok. Kısa süre içinde tekrar bakın.',
    allTopics: 'Tüm konular',
  },

  contact: {
    meta: {
      title: 'İletişim — Strateji Görüşmesi | DeepInsights.studio',
      description:
        'Konuşmaya başlayalım. Sağlık turizmi klinikleri için otorite PR, uluslararası SEO ve hasta kayıt sistemleri danışmanlığı için DeepInsights.studio ile iletişime geçin.',
    } as Meta,
    heroEyebrow: 'İletişim',
    heroH1Lead: 'Bir sohbetle',
    heroH1Accent: 'başlayalım.',
    heroBody:
      'Kliniğinizi, ulaşmak istediğiniz pazarları ve şu an işlemeyen tarafı anlatın. Doğru adres olup olmadığımızı açıkça söyleyelim.',
    formTitle: 'Bize mesaj gönderin',
    infoTitle: 'İletişim bilgileri',
    emailLabel: 'E-posta',
    locationLabel: 'Konum',
    hoursLabel: 'Çalışma saatleri',
    hoursValue: 'Pazartesi–Cuma, 09:00–18:00 (GMT+3)',
    languagesLabel: 'Diller',
    languagesValue: 'İngilizce, Türkçe',
    nextTitle: 'Bundan sonra ne oluyor?',
    nextSteps: [
      'Mesajınızı okuyup bir iş günü içinde yanıtlıyoruz',
      'Sizin saat diliminize uygun bir tanışma görüşmesi planlıyoruz',
      'Pazarlarınızı, kısıtlarınızı ve yardımcı olup olamayacağımızı konuşuyoruz',
      'Uygunsa size özel bir teklif gönderiyoruz',
    ],
  },
},
} as const;

export type Content = typeof content;
export function copy<L extends Lang>(lang: L) { return content[lang]; }
