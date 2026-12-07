// Serializable CaseStudy / Concept Work interfaces (icons stored as strings, not React.ElementType)
// This allows storage in localStorage and Firestore

export type ResultIconKey = 'TrendingUp' | 'Users' | 'DollarSign' | 'Target';

export interface StorableResult {
  icon: ResultIconKey;
  value: string;
  label: string;
  labelAr: string;
  color: string;
}

export interface StorableCaseStudy {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  gradient: string;
  industry: string;
  industryAr: string;
  timeline: string;
  challenge: string;
  challengeAr: string;
  solution: string;
  solutionAr: string;
  results: StorableResult[];
  deliverables: string[];
  deliverablesAr: string[];
  tags?: string[];
  tagsAr?: string[];
  description?: string;
  descriptionAr?: string;
  deliverableSummary?: string;
  deliverableSummaryAr?: string;
  logo?: string;
  isConcept?: boolean;
  isFeatured?: boolean;
  order?: number;
}

export const LEGACY_DEMO_IDS = ['bloom', 'strata', 'eduguide'];

export const defaultCaseStudies: StorableCaseStudy[] = [
  {
    id: 'concept-cafe',
    name: 'Neighborhood Café',
    nameAr: 'كافيه محلي عصري',
    category: 'Café · Social media',
    categoryAr: 'كافيه · سوشيال ميديا',
    gradient: 'linear-gradient(135deg, #FF8A3D 0%, #FFD166 100%)',
    industry: 'Café & Hospitality',
    industryAr: 'كافيهات ومطاعم',
    timeline: '30-Day Concept Plan',
    isConcept: true,
    challenge:
      'Local cafés often post static coffee photos that blend into the feed and rarely turn Instagram followers into actual weekday foot traffic.',
    challengeAr:
      'كثير من الكافيهات المحلية تنشر صوراً تقليدية للقهوة تضيع وسط المحتوى، ولا تحول المتابعين على إنستغرام إلى زيارات فعلية خلال أيام الأسبوع.',
    solution:
      'A 30-day reel series that turns regulars and baristas into the stars of the page, paired with geo-targeted Instagram ads around the neighborhood and a quick reservation/offer landing page.',
    solutionAr:
      'سلسلة ريلز لمدة 30 يوماً تجعل الزبائن الدائمين والباريستا نجوم الصفحة، مدعومة بإعلانات إنستغرام موجهة جغرافياً للمنطقة المحيطة مع صفحة هبوط سريعة للعروض والحجز.',
    results: [
      { icon: 'TrendingUp', value: '6', label: 'Carousel & Feed Posts', labelAr: 'بوستات وتصميمات', color: '#FF8A3D' },
      { icon: 'Users', value: '3', label: 'Short-Form Reels', labelAr: 'ريلز قصيرة وجذابة', color: '#A78BFA' },
      { icon: 'Target', value: '1', label: 'Offer Landing Page', labelAr: 'صفحة هبوط للعروض', color: '#7ED6B7' },
      { icon: 'DollarSign', value: 'Geo', label: 'Local Meta Ad Setup', labelAr: 'استهداف جغرافي محلي', color: '#FF8FB1' },
    ],
    deliverables: [
      '30-day content & reel script calendar',
      '6 branded feed posts & carousels',
      '3 punchy short-form reels',
      '1 mobile offer & location landing page',
      'Local Meta Ads targeting setup',
    ],
    deliverablesAr: [
      'خطة محتوى وسيناريوهات ريلز لمدة 30 يوماً',
      '6 بوستات وتصميمات كاروسيل بهوية متناسقة',
      '3 ريلز قصيرة وسريعة الإيقاع',
      'صفحة هبوط للموبايل للعروض والموقع',
      'إعداد حملات ميتا باستهداف جغرافي محلي',
    ],
    tags: ['Social Media', 'Reels', 'Landing Page'],
    tagsAr: ['سوشيال ميديا', 'ريلز', 'صفحة هبوط'],
    description: 'A 30-day reel series that turns regulars into the stars of the page and drives local foot traffic.',
    descriptionAr: 'سلسلة ريلز لمدة 30 يوماً تجعل الزبائن الدائمين نجوم الصفحة وتجذب زواراً جدداً من المنطقة.',
    deliverableSummary: '6 posts · 3 reels · 1 landing page',
    deliverableSummaryAr: '6 بوستات · 3 ريلز · صفحة هبوط واحدة',
    order: 1,
  },
  {
    id: 'concept-clinic',
    name: 'Aesthetic & Dental Clinic',
    nameAr: 'عيادة تجميل وأسنان',
    category: 'Clinic · Lead Funnel',
    categoryAr: 'عيادة · مسار حجوزات',
    gradient: 'linear-gradient(135deg, #A78BFA 0%, #FF8FB1 100%)',
    industry: 'Healthcare & Clinics',
    industryAr: 'العيادات والمراكز الطبية',
    timeline: '14-Day Launch Concept',
    isConcept: true,
    challenge:
      'Patients scroll past generic before-and-after ads, while clinic reception teams lose warm inquiries in scattered DMs with slow follow-up.',
    challengeAr:
      'يتجاهل المرضى الإعلانات الطبية التقليدية، بينما تضيع الاستفسارات الجادة وسط رسائل السوشيال ميديا المتفرقة بسبب بطء المتابعة.',
    solution:
      'Educational doctor-led reels that build real trust before the click, connected to a fast consultation booking page that routes leads straight into WhatsApp and a simple CRM tracker.',
    solutionAr:
      'ريلز توعوية قصيرة بقيادة الأطباء تبني الثقة قبل النقر، مرتبطة بصفحة حجز سريعة توجه بيانات المريض مباشرة إلى واتساب وجدول متابعة CRM بسيط.',
    results: [
      { icon: 'Users', value: '4', label: 'Doctor Trust Reels', labelAr: 'ريلز توعوية بالطبيب', color: '#A78BFA' },
      { icon: 'Target', value: '1', label: 'Booking Landing Page', labelAr: 'صفحة حجز استشارات', color: '#7ED6B7' },
      { icon: 'TrendingUp', value: 'WA', label: 'WhatsApp Auto-Routing', labelAr: 'ربط فوري بواتساب', color: '#FF8A3D' },
      { icon: 'DollarSign', value: 'CRM', label: 'Simple Lead Tracker', labelAr: 'نظام متابعة عملاء بسيط', color: '#FF8FB1' },
    ],
    deliverables: [
      '4 educational doctor-led reel scripts & edits',
      '6 patient FAQ & trust carousel posts',
      '1 mobile-first consultation booking page',
      'Instant WhatsApp & email lead routing',
      'Simple CRM sheet to track every booking',
    ],
    deliverablesAr: [
      '4 ريلز توعوية للأطباء لبناء الثقة',
      '6 بوستات للإجابة على أسئلة المرضى الشائعة',
      'صفحة حجز استشارات سريعة للموبايل',
      'توجيه فوري للطلبات عبر واتساب والإيميل',
      'نظام متابعة CRM بسيط لكل حجز',
    ],
    tags: ['Lead Funnel', 'WhatsApp Routing', 'Meta Ads'],
    tagsAr: ['مسار حجوزات', 'ربط واتساب', 'إعلانات ميتا'],
    description: 'Trust-first doctor reels paired with a mobile booking page that sends patient leads straight to WhatsApp.',
    descriptionAr: 'ريلز توعوية تبني الثقة مع صفحة حجز للموبايل ترسل استفسارات المرضى مباشرة إلى واتساب.',
    deliverableSummary: '6 posts · 4 reels · 1 booking page',
    deliverableSummaryAr: '6 بوستات · 4 ريلز · صفحة حجز واحدة',
    order: 2,
  },
  {
    id: 'concept-fashion',
    name: 'Local Fashion & Beauty Brand',
    nameAr: 'علامة أزياء وتجميل محلية',
    category: 'Online Store · Full Stack',
    categoryAr: 'متجر إلكتروني · منظومة متكاملة',
    gradient: 'linear-gradient(135deg, #7ED6B7 0%, #1E1E1E 100%)',
    industry: 'Beauty & Fashion D2C',
    industryAr: 'الأزياء والتجميل والتجارة الإلكترونية',
    timeline: '30-Day Growth Concept',
    isConcept: true,
    challenge:
      'Many local fashion and beauty stores rely only on DM orders or slow product pages, losing impulse buyers between seeing a reel and completing checkout.',
    challengeAr:
      'تعتمد كثير من علامات الأزياء والتجميل المحلية على الطلبات عبر الرسائل فقط أو صفحات بطيئة، فتخسر المشتري بين مشاهدة الريل وإتمام الطلب.',
    solution:
      'Styling and unboxing reels built for TikTok & Instagram, paired with a clean mobile storefront and weekly ad creative testing on Meta & TikTok.',
    solutionAr:
      'ريلز تنسيق إطلالات وفتح منتجات مصممة لتيك توك وإنستغرام، مع متجر سريع وسلس للموبايل واختبار أسبوعي للزوايا الإعلانية على ميتا وتيك توك.',
    results: [
      { icon: 'TrendingUp', value: '8', label: 'Product & Lookbook Posts', labelAr: 'بوستات منتجات وإطلالات', color: '#7ED6B7' },
      { icon: 'Users', value: '4', label: 'Styling & Hook Reels', labelAr: 'ريلز تنسيق وتجربة', color: '#FF8FB1' },
      { icon: 'Target', value: '1', label: 'Fast Mobile Storefront', labelAr: 'واجهة متجر سريعة', color: '#A78BFA' },
      { icon: 'DollarSign', value: '2', label: 'Ad Platforms (Meta + TikTok)', labelAr: 'منصتا إعلان (ميتا وتيك توك)', color: '#FFD166' },
    ],
    deliverables: [
      '8 lookbook & product highlight posts',
      '4 styling & unboxing reels',
      'Clean Shopify / WooCommerce storefront layout',
      'Meta & TikTok ad creative variations',
      'Weekly ad & sales performance report',
    ],
    deliverablesAr: [
      '8 بوستات لعرض المنتجات والإطلالات',
      '4 ريلز لتنسيق الملابس وتجربة المنتجات',
      'تصميم واجهة متجر سريعة على Shopify أو WooCommerce',
      'تنويعات إعلانية لـ Meta و TikTok',
      'تقرير أسبوعي واضح للأداء والمبيعات',
    ],
    tags: ['E-Commerce', 'TikTok & Meta', 'Storefront'],
    tagsAr: ['متجر إلكتروني', 'تيك توك وميتا', 'تصميم متجر'],
    description: 'Styling reels and scroll-stopping ads connected to a clean mobile store built to turn views into orders.',
    descriptionAr: 'ريلز تنسيق وإعلانات جذابة متصلة بمتجر سريع للموبايل يحوّل المشاهدات إلى طلبات فعلية.',
    deliverableSummary: '8 posts · 4 reels · 1 storefront',
    deliverableSummaryAr: '8 بوستات · 4 ريلز · واجهة متجر واحدة',
    order: 3,
  },
];
