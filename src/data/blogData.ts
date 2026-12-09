export interface BlogPost {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  category: string;
  categoryAr: string;
  author: string;
  authorAr: string;
  date: string;
  dateAr: string;
  image: string;
}

// Sorted newest first
export const blogPosts: BlogPost[] = [
  {
    id: 'cac-vs-ltv-guide',
    title: 'The CAC to LTV Playbook: What You Can Actually Afford to Spend on Ads',
    titleAr: 'دليل تكلفة اكتساب العميل (CAC) وقيمته الدائمة (LTV): كيف تحسب أرباحك الحقيقية؟',
    excerpt:
      'Stop blindly staring at ROAS. Learn how to balance Customer Acquisition Cost against Lifetime Value before scaling your ad budget.',
    excerptAr:
      'توقف عن النظر لعائد الإعلانات السطحي فقط. تعلم كيف توازن بين تكلفة العميل وقيمته الشرائية قبل زيادة ميزانيتك الإعلانية.',
    content: `
Many founders make the mistake of looking only at immediate Return on Ad Spend (ROAS). If your average customer buys once for 1,000 EGP and never returns, spending 800 EGP to acquire them leaves almost no room for product costs and overhead.

Understanding the relationship between **CAC (Customer Acquisition Cost)** and **LTV (Customer Lifetime Value)** helps you set realistic ad budgets instead of guessing.

### 1. The 3:1 Benchmark
A widely used rule of thumb for healthy growth is aiming for an LTV that is at least **3x your CAC**:
- **1:1 or less:** You are likely losing money on every order once fulfillment and operating costs are included.
- **3:1:** A healthier margin that gives you room to reinvest in ads steadily.
- **5:1 or higher:** Your offer and retention are strong enough to test scaling into new audiences.

### 2. Practical Ways to Lower CAC
- **Creative Testing:** Testing fresh hooks, short reels, and different value angles each month helps you find what actually lowers cost per click and cost per inquiry.
- **Clear Landing Pages:** Answer common buyer questions up front so ad clicks turn into serious inquiries instead of bounces.

### 3. Practical Ways to Increase LTV
- **Post-Purchase Follow-Ups:** Simple WhatsApp or email check-ins within 14 days of a first order encourage repeat purchases.
- **Loyal Customer Offers:** Give returning buyers early access or bundle perks so they keep coming back without paying for another ad click.
    `,
    contentAr: `
يقع كثير من أصحاب المشاريع في فخ النظر إلى عائد الإعلانات المباشر (ROAS) فقط دون حساب التكلفة الكاملة. إذا كان العميل يشتري مرة واحدة ولا يعود، فإن ارتفاع تكلفة جلبه قد يلتهم هامش الربح بالكامل.

فهم العلاقة بين **تكلفة اكتساب العميل (CAC)** و**القيمة الدائمة لمشترياته (LTV)** يساعدك على تحديد ميزانية إعلانات واقعية ومستدامة.

### 1. قاعدة 3 إلى 1 الاسترشادية
من أكثر المعايير استخداماً للنمو الصحي أن تكون القيمة الدائمة للعميل حوالي 3 أضعاف تكلفة جلبه:
- **1 إلى 1 أو أقل:** غالباً تخسر بعد خصم تكلفة المنتج والشحن والتشغيل.
- **3 إلى 1:** هامش صحي يسمح لك بالاستمرار والتوسع بثبات.
- **5 إلى 1 فأكثر:** عرضك وتكرار الشراء قويان بما يكفي لاختبار التوسع لجمهور أكبر.

### 2. طرق عملية لخفض تكلفة اكتساب العميل (CAC)
- **اختبار الزوايا الإعلانية:** تجربة خطافات وريلز ورسائل متنوعة كل شهر تكشف الأفضل أداءً وتخفض تكلفة النقر والرسالة.
- **صفحات هبوط واضحة:** الإجابة عن أسئلة المشتري بوضوح تقلل من الزيارات غير الجادة.

### 3. طرق عملية لرفع القيمة الدائمة للعميل (LTV)
- **المتابعة بعد الشراء:** رسائل لطيفة عبر واتساب أو الإيميل بعد أول طلب تشجع على الشراء المتكرر.
- **عروض للعملاء المتكررين:** مكافأة العملاء الدائمين بعروض حصرية تقلل اعتمادك الكامل على الإعلانات الممولة.
    `,
    category: 'Growth Analytics',
    categoryAr: 'تحليلات النمو',
    author: 'The Social Club Team',
    authorAr: 'فريق The Social Club',
    date: 'Oct 28, 2026',
    dateAr: '28 أكتوبر 2026',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'meta-vs-google-ads-2026',
    title: 'Meta Ads vs. Google Ads in 2026: Which Channel Should You Start With?',
    titleAr: 'إعلانات ميتا أم جوجل في 2026؟ بأيهما تبدأ لمشروعك؟',
    excerpt:
      'Should you create demand on Instagram and TikTok or capture search intent on Google? A practical breakdown for small and growing brands.',
    excerptAr:
      'هل تصنع الطلب على إنستغرام وميتا أم تلتقط الباحثين الجاهزين على جوجل؟ دليل عملي للعلامات الصغيرة والنامية.',
    content: `
Choosing between Meta Ads (Facebook & Instagram) and Google Ads is one of the first decisions growing brands face when setting a monthly ad budget.

The short answer: **They do different jobs and work best together.** Picking the right starting channel for your business type saves budget early on.

### 1. Creating Demand (Meta & TikTok) vs. Capturing Demand (Google)
- **Google Search:** Captures people who are already actively searching for a solution — like *"dental clinic near me"* or *"catering service Cairo"*.
- **Meta & TikTok:** Puts your brand in front of people who were not searching yet, using short-form video, strong visuals, and clear offers.

### 2. Matching the Channel to Your Business
- **Cafés, Beauty, Fashion & Online Stores:** Visual social platforms like Meta and TikTok are usually the strongest starting point because people buy with their eyes.
- **Clinics & Local Services:** Combining Google Search for urgent inquiries with Meta retargeting and educational reels builds both trust and steady bookings.

### 3. Connecting Both Over Time
Once your first channel brings in steady inquiries, pairing Meta awareness with Google search capture helps you stay visible whenever prospects look up your brand name.
    `,
    contentAr: `
الاختيار بين إعلانات ميتا (فيسبوك وإنستغرام) وإعلانات جوجل هو أول قرار يواجه العلامات التجارية عند تخصيص ميزانيتها الإعلانية.

الإجابة المباشرة: **كل منصة تؤدي دوراً مختلفاً، والاثنتان تكملان بعضهما البعض.** لكن البدء بالمنصة الأنسب لنشاطك يوفر عليك الكثير من الميزانية.

### 1. صناعة الطلب (Meta و TikTok) مقابل التقاط البحث الجاهز (Google)
- **بحث جوجل:** يلتقط الأشخاص الذين يبحثون بالفعل عن خدمة الآن مثل *"عيادة أسنان قريبة"* أو *"تصميم مواقع"*.
- **ميتا وتيك توك:** يعرضان منتجك أمام أشخاص لم يكونوا يبحثون عنه قبل ثوانٍ، بالاعتماد على الريلز والصور الجذابة والعرض الواضح.

### 2. اختيار المنصة حسب نشاطك
- **الكافيهات والأزياء والتجميل والمتاجر الإلكترونية:** منصات ميتا وتيك توك هي الأنسب للبداية لأن القرار فيها بصري بالدرجة الأولى.
- **العيادات والخدمات المحلية:** الدمج بين بحث جوجل للطلبات العاجلة وإعلانات ميتا التوعوية يبني الثقة ويجلب الحجوزات.

### 3. المعادلة المتكاملة بين المنصتين
عندما تستقر القناة الأولى وتبدأ بجلب استفسارات منتظمة، يساعدك الجمع بين السوشيال ميديا وجوجل في البقاء أمام العميل في كل خطوة حتى إتمام الحجز أو الشراء.
    `,
    category: 'Paid Advertising',
    categoryAr: 'إعلانات مدفوعة',
    author: 'The Social Club Team',
    authorAr: 'فريق The Social Club',
    date: 'Oct 12, 2026',
    dateAr: '12 أكتوبر 2026',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'reduce-cpl-real-estate',
    title: 'How to Improve Lead Quality and Lower Wasted Ad Spend in High-Ticket Niches',
    titleAr: 'كيف ترفع جودة العملاء المحتملين وتقلل الهدر الإعلاني؟',
    excerpt:
      'A practical guide to pre-qualification forms, clear creative angles, and faster follow-up so your budget goes toward real buyers.',
    excerptAr:
      'دليل عملي لبناء نماذج التأهيل المسبق والرسائل الإعلانية الواضحة والمتابعة السريعة لتوجيه ميزانيتك نحو العملاء الجادين.',
    content: `
In high-ticket niches like clinics, interior design, and real estate, generic lead generation campaigns can burn through budget while bringing in unqualified inquiries.

The issue is focusing only on *cheap leads* instead of *serious inquiries*. Ten genuinely interested prospects are worth far more than hundreds of accidental clicks.

Here are 3 practical principles to improve lead quality while keeping Cost Per Lead under control:

### 1. Ask 2–3 Qualifying Questions Up Front
Instead of a blank one-field form, add simple qualifying questions about budget, location, or timeline. That small amount of friction filters out accidental taps while keeping serious buyers moving forward.

### 2. Be Specific in Your Ad Creative
Vague ads attract vague inquiries. Clearly mention your location, offer, and who the service is built for inside the first three seconds of a reel or the headline of a post.

### 3. Fast Follow-Up & Simple Tracking
Speed matters. Routing inquiries directly to WhatsApp and logging them in a simple CRM sheet ensures every warm lead gets a reply within minutes instead of hours.
    `,
    contentAr: `
في الأنشطة ذات القيمة العالية مثل العيادات والتصميم الداخلي والعقارات، قد تستنزف الحملات العشوائية الميزانية في استفسارات غير جادة.

المشكلة غالباً هي التركيز على *أرخص سعر للرسالة* بدلاً من *جودة العميل*. عشرة عملاء مهتمين فعلياً أفضل بكثير من مئات النقرات العشوائية.

إليك 3 مبادئ عملية لرفع جودة العملاء المحتملين وتقليل الهدر:

### 1. طرح سؤالين أو ثلاثة للتأهيل المسبق
بدلاً من نموذج فارغ تماماً، أضف أسئلة بسيطة حول الخدمة المطلوبة أو المنطقة أو التوقيت المناسب. هذه الخطوة البسيطة تقلل الاستفسارات غير الجادة.

### 2. الوضوح في الإعلان منذ أول 3 ثوانٍ
الإعلانات الغامضة تجلب استفسارات غير مناسبة. اذكر موقعك والعرض ولمن تناسب الخدمة بوضوح داخل الريل أو عنوان الإعلان.

### 3. سرعة الرد والمتابعة المنظمة
سرعة الاستجابة تصنع فرقاً ضخماً. توجيه الطلبات مباشرة إلى واتساب وتسجيلها في جدول CRM بسيط يضمن عدم ضياع أي عميل مهتم.
    `,
    category: 'Paid Advertising',
    categoryAr: 'إعلانات مدفوعة',
    author: 'The Social Club Team',
    authorAr: 'فريق The Social Club',
    date: 'Sep 25, 2026',
    dateAr: '25 سبتمبر 2026',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'ecommerce-conversion-rate',
    title: '5 Practical UX Tweaks to Improve Your Online Store Conversion Rate',
    titleAr: '5 تعديلات عملية في تجربة المستخدم لرفع مبيعات متجرك الإلكتروني',
    excerpt:
      'Before spending more on ads, fix these 5 common product page and checkout friction points that cause mobile shoppers to leave.',
    excerptAr:
      'قبل زيادة ميزانية إعلاناتك، عالج هذه النقاط الـ 5 الشائعة في صفحات المنتجات والدفع والتي تسبب خروج المتسوقين من الموبايل.',
    content: `
Sending paid traffic to a slow or confusing online store is one of the fastest ways to waste ad spend.

Before increasing your monthly ad budget, check these 5 high-impact storefront basics:

### 1. Simplify Mobile Checkout
Most social media shoppers buy from their phones. Removing unnecessary form fields and offering clear payment options (including Cash on Delivery where relevant and mobile wallets) reduces checkout drop-offs.

### 2. Clear, Sticky Add-to-Cart Button
On mobile screens, shoppers should never have to scroll back up to find the "Add to Cart" or "Order Now" button after reading product details.

### 3. Put Trust Details Near the Button
Display sizing guides, return policies, and genuine customer feedback right beside the price and CTA button — not buried in the footer.

### 4. Be Transparent About Shipping
Unexpected shipping fees or unclear delivery timelines are the #1 reason shoppers abandon their cart. Show delivery times and fees clearly on the product page.

### 5. Keep Pages Fast & Lightweight
Heavy uncompressed images and cluttered scripts slow down mobile loading. Optimizing images and keeping your store layout clean helps visitors stay long enough to browse and buy.
    `,
    contentAr: `
توجيه الإعلانات المدفوعة إلى متجر بطيء أو معقد هو أسرع طريقة لإهدار ميزانية التسويق.

قبل زيادة ميزانية إعلاناتك، راجع هذه الأساسيات الخمسة في متجرك:

### 1. تبسيط خطوات الطلب على الموبايل
أغلب زوار السوشيال ميديا يتسوقون من هواتفهم. تقليل الحقول غير الضرورية وتوضيح خيارات الدفع يقلل بشكل كبير من ترك السلة.

### 2. زر طلب واضح وثابت على الموبايل
يجب أن يكون زر "أضف للسلة" أو "اطلب الآن" سهل الوصول أثناء تصفح تفاصيل المنتج دون الحاجة للرجوع لأعلى الصفحة.

### 3. وضع عناصر الثقة بجانب زر الشراء
اعرض جدول المقاسات وسياسة الاستبدال والاسترجاع وتقييمات المشترين بالقرب من السعر وزر الشراء مباشرة.

### 4. الشفافية في الشحن والتوصيل
مصاريف الشحن المفاجئة أو عدم وضوح مدة التوصيل هما السبب الأول لترك السلة. اذكرهما بوضوح في صفحة المنتج.

### 5. سرعة تحميل الصفحات والصور
الصور ذات الأحجام الضخمة والإضافات الثقيلة تبطئ المتجر على بيانات الهاتف. ضغط الصور والحفاظ على تصميم نظيف يبقي الزائر داخل المتجر حتى إتمام الشراء.
    `,
    category: 'Web Development',
    categoryAr: 'تطوير الويب',
    author: 'The Social Club Team',
    authorAr: 'فريق The Social Club',
    date: 'Sep 18, 2026',
    dateAr: '18 سبتمبر 2026',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
  },
];
