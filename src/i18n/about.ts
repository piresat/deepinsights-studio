import type { Lang } from '../consts';

/* ====================================================================
   The About page has its own copy, written for a full-page design
   rather than fitted into the shared page template.
   ==================================================================== */

export interface Principle { n: string; title: string; body: string }
export interface Market { code: string; name: string; line: string; body: string }

export interface AboutCopy {
  meta: { title: string; description: string };

  eyebrow: string;
  h1: string[];
  h1Accent: number;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  facts: { k: string; v: string }[];

  posEyebrow: string;
  posStatement: string;
  posBody: string[];

  howEyebrow: string;
  howTitle: string;
  howLead: string;
  principles: Principle[];

  mktEyebrow: string;
  mktTitle: string;
  mktLead: string;
  markets: Market[];
  mktNote: string;

  teamEyebrow: string;
  teamTitle: string;
  teamLead: string;

  clientsEyebrow: string;
  clientsTitle: string;
  clientsLead: string;

  workEyebrow: string;
  workTitle: string;
  workLead: string;
  workCta: string;

  ctaTitle: string;
  ctaLead: string;
  ctaButton: string;
}

export const about: Record<Lang, AboutCopy> = {
  en: {
    meta: {
      title: 'About Deep Insights Studio | Health Tourism Agency',
      description:
        'An Istanbul communications agency working only in health tourism. Meet the team positioning clinics and doctors for patients in Türkiye, the UK and the US.',
    },

    eyebrow: 'About the studio',
    h1: ['We work on', 'one problem:', 'trust across a border.'],
    h1Accent: 2,
    lead:
      'Deep Insights Studio is a communications agency for health tourism. A patient weighing surgery abroad decides alone, on a phone, months before anyone at the clinic hears from them. Everything we build exists to be convincing in that moment.',
    ctaPrimary: 'Request a strategy call',
    ctaSecondary: 'See our work',
    facts: [
      { k: 'Founded', v: '2024' },
      { k: 'Based in', v: 'Istanbul' },
      { k: 'Markets', v: 'TR · UK · US' },
      { k: 'Languages', v: 'English · Turkish' },
    ],

    posEyebrow: 'Position',
    posStatement:
      'Most agencies sell health tourism clinics more advertising. We sell them a reason to be believed.',
    posBody: [
      'The sector runs on paid acquisition: more impressions, lower cost per lead, a coordinator chasing WhatsApp messages at midnight. It works until the budget stops, and it never compounds.',
      'We build the other thing — the structured authority that makes a clinician recognisable to a patient, to Google and increasingly to the AI assistant answering the question first. That asset belongs to the clinic, and it keeps working after the campaign ends.',
    ],

    howEyebrow: 'How we work',
    howTitle: 'Three commitments, held on every project',
    howLead:
      'Not a methodology diagram. These are the three things we will not trade away when a deadline gets tight.',
    principles: [
      {
        n: '01',
        title: 'Understand before producing',
        body: 'No page, campaign or form is written until we know how patients in that market actually choose. Research is not a phase we bill for and skip; it is where the argument comes from.',
      },
      {
        n: '02',
        title: 'Build what the clinic keeps',
        body: 'Positioning, structured data, intake systems, content that holds up. We would rather ship fewer things that compound than a campaign that disappears with its budget.',
      },
      {
        n: '03',
        title: 'Say only what is true',
        body: 'Medical claims get checked. No invented statistics, no borrowed before-and-afters, no promises a surgeon has not made. In this sector a single overclaim costs more than it earns.',
      },
    ],

    mktEyebrow: 'Markets',
    mktTitle: 'Three markets, three different patients',
    mktLead:
      'A British patient comparing clinics, an American patient weighing cost against insurance and a Turkish patient choosing between local specialists are not one audience. We build the argument separately for each.',
    markets: [
      {
        code: 'TR',
        name: 'Türkiye',
        line: 'Reputation over price',
        body: 'Domestic authority building for specialists who compete on standing rather than discounting. The patient is local, informed, and asking colleagues before they ask Google.',
      },
      {
        code: 'UK',
        name: 'United Kingdom',
        line: 'The waiting-list alternative',
        body: 'Regulatory-aware messaging that leads with credentials, aftercare and what happens if something goes wrong at home. The question is never only the price.',
      },
      {
        code: 'US',
        name: 'United States',
        line: 'Cost against coverage',
        body: 'Positioning for patients travelling for procedures their insurance will not cover. Price matters here, but only once safety has already been settled.',
      },
    ],
    mktNote: 'Istanbul based. A large share of the world\u2019s medical travel passes through this city, which means we watch how international patients compare clinics long before anyone fills in a form.',

    teamEyebrow: 'The team',
    teamTitle: 'A small senior team',
    teamLead:
      'Every engagement is run by the people below. Nothing is handed to juniors after the pitch, because there are no juniors.',

    clientsEyebrow: 'Clients',
    clientsTitle: 'Who we work with',
    clientsLead:
      'Clinics, surgeons and health tourism platforms, mostly serving patients who travel. A few clients from outside the sector, where the problem was the same.',

    workEyebrow: 'Selected work',
    workTitle: 'Medlinko',
    workLead:
      'A UK-to-Türkiye health tourism brand. We designed and built the site: 24 treatment pages, treatment-aware enquiry forms, 60+ infographics and the technical SEO under it.',
    workCta: 'Read the case study',

    ctaTitle: 'Before you advertise — get direction.',
    ctaLead:
      'Tell us about your clinic, the markets you want and what is not working. We will tell you honestly whether we are the right studio for it.',
    ctaButton: 'Request a strategy call',
  },

  tr: {
    meta: {
      title: 'Hakkımızda | Sağlık Turizmi İletişim Ajansı',
      description:
        'Yalnızca sağlık turizminde çalışan İstanbul merkezli bir iletişim ajansı. Türkiye, İngiltere ve ABD pazarları için klinikleri konumlandıran ekibimizle tanışın.',
    },

    eyebrow: 'Stüdyo hakkında',
    h1: ['Tek bir problem', 'üzerinde çalışıyoruz:', 'sınır ötesinde güven.'],
    h1Accent: 2,
    lead:
      'Deep Insights Studio, sağlık turizmi için çalışan bir iletişim ajansı. Yurt dışında ameliyat düşünen bir hasta kararını tek başına, telefonunda, klinikle konuşmadan aylar önce veriyor. Kurduğumuz her şey o anda ikna edici olmak için var.',
    ctaPrimary: 'Strateji görüşmesi talep et',
    ctaSecondary: 'İşlerimize bakın',
    facts: [
      { k: 'Kuruluş', v: '2024' },
      { k: 'Merkez', v: 'İstanbul' },
      { k: 'Pazarlar', v: 'TR · UK · US' },
      { k: 'Diller', v: 'İngilizce · Türkçe' },
    ],

    posEyebrow: 'Konum',
    posStatement:
      'Çoğu ajans sağlık turizmi kliniklerine daha fazla reklam satar. Biz onlara inanılmak için bir sebep kuruyoruz.',
    posBody: [
      'Sektör ücretli trafikle dönüyor: daha fazla gösterim, daha düşük başvuru maliyeti, gece yarısı WhatsApp mesajı kovalayan bir koordinatör. Bütçe durana kadar işliyor ve hiçbir zaman birikmiyor.',
      'Biz diğerini kuruyoruz: bir hekimi hastaya, Google\u2019a ve giderek soruyu ilk yanıtlayan yapay zekâ asistanına tanıdık kılan yapılandırılmış otoriteyi. O varlık kliniğin kendisine ait kalıyor ve kampanya bittikten sonra da çalışmaya devam ediyor.',
    ],

    howEyebrow: 'Nasıl çalışıyoruz',
    howTitle: 'Her projede tuttuğumuz üç söz',
    howLead:
      'Metodoloji şeması değil. Teslim tarihi sıkıştığında bile vazgeçmediğimiz üç şey.',
    principles: [
      {
        n: '01',
        title: 'Üretmeden önce anlamak',
        body: 'O pazardaki hastaların gerçekte nasıl seçim yaptığını bilmeden tek bir sayfa, kampanya veya form yazılmıyor. Araştırma, faturalandırıp atladığımız bir aşama değil; argümanın geldiği yer.',
      },
      {
        n: '02',
        title: 'Klinikte kalacak olanı kurmak',
        body: 'Konumlandırma, yapılandırılmış veri, hasta kayıt sistemleri, ayakta kalan içerik. Bütçesiyle birlikte kaybolan bir kampanya yerine, biriken daha az sayıda iş çıkarmayı tercih ederiz.',
      },
      {
        n: '03',
        title: 'Yalnızca doğru olanı söylemek',
        body: 'Tıbbi iddialar kontrol edilir. Uydurma istatistik, ödünç alınmış öncesi-sonrası, cerrahın vermediği söz yok. Bu sektörde tek bir abartı, kazandırdığından fazlasına mal olur.',
      },
    ],

    mktEyebrow: 'Pazarlar',
    mktTitle: 'Üç pazar, üç farklı hasta',
    mktLead:
      'Klinik karşılaştıran bir İngiliz hasta, maliyeti sigortasıyla tartan bir Amerikalı hasta ve yerel uzmanlar arasında seçim yapan bir Türk hasta tek bir kitle değildir. Argümanı her biri için ayrı kuruyoruz.',
    markets: [
      {
        code: 'TR',
        name: 'Türkiye',
        line: 'Fiyat değil itibar',
        body: 'İndirimle değil duruşla rekabet eden uzmanlar için yurt içi otorite inşası. Hasta yerli, bilgili ve Google\u2019a sormadan önce meslektaşlarına soruyor.',
      },
      {
        code: 'UK',
        name: 'İngiltere',
        line: 'Bekleme listesine alternatif',
        body: 'Mevzuata hâkim bir dil: diplomalar, takip bakımı ve ülkesine döndükten sonra bir sorun çıkarsa ne olacağı. Soru hiçbir zaman sadece fiyat değil.',
      },
      {
        code: 'US',
        name: 'Amerika',
        line: 'Maliyete karşı teminat',
        body: 'Sigortasının karşılamadığı işlemler için seyahat eden hastalara yönelik konumlandırma. Fiyat burada önemli, ama ancak güvenlik konusu kapandıktan sonra.',
      },
    ],
    mktNote: 'Merkezimiz İstanbul. Dünyadaki tıbbi seyahatin büyük bölümü bu şehrin içinden geçiyor; bu da uluslararası hastaların klinikleri daha hiçbir form doldurmadan nasıl karşılaştırdığını görmemizi sağlıyor.',

    teamEyebrow: 'Ekip',
    teamTitle: 'Küçük ve kıdemli bir ekip',
    teamLead:
      'Her proje aşağıdaki kişiler tarafından yürütülür. Sunumdan sonra hiçbir iş juniorlara devredilmez, çünkü junior yok.',

    clientsEyebrow: 'Müşteriler',
    clientsTitle: 'Kimlerle çalışıyoruz',
    clientsLead:
      'Klinikler, cerrahlar ve sağlık turizmi platformları; çoğunlukla seyahat eden hastalara hizmet verenler. Problemin aynı olduğu birkaç sektör dışı müşteri.',

    workEyebrow: 'Seçilmiş iş',
    workTitle: 'Medlinko',
    workLead:
      'İngiltere\u2019den Türkiye\u2019ye hasta getiren bir sağlık turizmi markası. Siteyi tasarlayıp geliştirdik: 24 tedavi sayfası, tedaviye özel başvuru formları, 60+ infografik ve altındaki teknik SEO.',
    workCta: 'Vaka çalışmasını oku',

    ctaTitle: 'Reklam vermeden önce — yön belirleyin.',
    ctaLead:
      'Kliniğinizi, hedeflediğiniz pazarları ve işlemeyen tarafı anlatın. Doğru stüdyo olup olmadığımızı açıkça söyleyelim.',
    ctaButton: 'Strateji görüşmesi talep et',
  },
};
