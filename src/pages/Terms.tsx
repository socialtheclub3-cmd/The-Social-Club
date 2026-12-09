import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { localizePath } from '../utils/i18nRouting';

const Terms: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF4EC] dark:bg-[#1E1E1E] pt-28 pb-16 text-[#1E1E1E] dark:text-[#FAF4EC] transition-colors duration-300">
      <SEO
        title={isAr ? 'شروط الاستخدام' : 'Terms of Service'}
        description={
          isAr
            ? 'شروط الاستخدام لوكالة The Social Club في مصر.'
            : 'Terms of Service for The Social Club'
        }
        url="/terms"
      />
      <div className="container-custom max-w-4xl mx-auto">
        <div className="mb-8">
          <Link to={localizePath('/', lang)} className="text-sm font-semibold text-[#1E1E1E] dark:text-[#A78BFA] underline underline-offset-4">
            {isAr ? '→ العودة للرئيسية' : '← Back to Home'}
          </Link>
        </div>

        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 rounded-2xl bg-[#7ED6B7] text-[#1E1E1E] flex items-center justify-center flex-shrink-0">
            <CheckCircle size={28} />
          </div>
          <h1 className="font-heading text-[32px] leading-[36px] md:text-[48px] md:leading-[52px] font-bold">
            {isAr ? 'شروط الاستخدام' : 'Terms of Service'}
          </h1>
        </div>

        <div className="bg-[#FBE3E0] dark:bg-[#1E1E1E] p-8 md:p-12 rounded-3xl border border-[#1E1E1E]/12 dark:border-[#FAF4EC]/15 space-y-8 text-[15px] md:text-[16px] leading-[26px]">
          {isAr ? (
            <>
              <p className="font-semibold text-[#1E1E1E] dark:text-[#A78BFA]">آخر تحديث: {new Date().toLocaleDateString('ar-EG')}</p>
              <section>
                <h2 className="text-2xl font-black mb-4">1. القبول بالشروط</h2>
                <p>باستخدامك لموقع "The Social Club" أو التعاقد معنا لتقديم خدمات تسويقية، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء منها، يُرجى عدم استخدام موقعنا.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">2. الخدمات المقدمة</h2>
                <p>نحن وكالة نمو رقمي نقدم خدمات (التسويق الإلكتروني، تطوير الويب، جلب العملاء المحتملين). تخضع كافة اتفاقيات العمل والمشاريع لعقود منفصلة تحدد النطاق الزمني والتكلفة بشكل مفصل.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">3. حقوق الملكية الفكرية</h2>
                <p>جميع المحتويات الموجودة على هذا الموقع (النصوص، التصاميم، الشعارات، الصور) هي ملك لـ "The Social Club" ولا يجوز نسخها أو استخدامها دون إذن كتابي مسبق.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">4. إخلاء المسؤولية</h2>
                <p>نحن نبذل قصارى جهدنا لتقديم أفضل النتائج التسويقية، ولكننا لا نضمن عوائد استثمار محددة (ROI) حيث تخضع النتائج لمتغيرات السوق والمنافسة.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">5. التعديلات</h2>
                <p>نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر التغييرات على هذه الصفحة وتصبح سارية المفعول فور نشرها.</p>
              </section>
            </>
          ) : (
            <>
              <p className="font-semibold text-[#1E1E1E] dark:text-[#A78BFA]">Last Updated: {new Date().toLocaleDateString('en-US')}</p>
              <section>
                <h2 className="text-2xl font-black mb-4">1. Acceptance of Terms</h2>
                <p>By accessing or using the "The Social Club" website or engaging our marketing services, you agree to be bound by these Terms of Service. If you do not agree to any part of these terms, please do not use our website.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">2. Services Provided</h2>
                <p>We are a digital growth agency offering services such as digital marketing, web development, and lead generation. All business engagements are subject to separate proposals outlining scope, timeline, and cost.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">3. Intellectual Property Rights</h2>
                <p>All content on this website (text, designs, logos, images) is the property of "The Social Club" and may not be copied or used without prior written permission.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">4. Disclaimer</h2>
                <p>We strive to deliver the best possible marketing results, but we do not guarantee specific returns on investment (ROI) as results are subject to market variables and competition.</p>
              </section>
              <section>
                <h2 className="text-2xl font-black mb-4">5. Modifications</h2>
                <p>We reserve the right to modify these terms at any time. Changes will be posted on this page and are effective immediately upon posting.</p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Terms;
