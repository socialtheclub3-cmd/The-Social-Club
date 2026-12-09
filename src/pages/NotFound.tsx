import React from 'react';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import SEO from '../components/SEO';
import { localizePath } from '../utils/i18nRouting';

const NotFound: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  return (
    <div
      className="min-h-screen bg-[#FAF4EC] dark:bg-[#1E1E1E] flex items-center justify-center overflow-hidden relative"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <SEO title={isAr ? '404 - الصفحة غير موجودة' : '404 - Page Not Found'} noIndex />

      <div className="container-custom text-center relative z-10 py-24">
        <span className="font-heading block text-[120px] sm:text-[180px] font-bold leading-none text-[#A78BFA] select-none mb-4">
          404
        </span>

        <span className="inline-flex items-center gap-2 font-label text-[#1E1E1E] dark:text-[#FAF4EC] mb-4">
          <span className="w-2 h-2 rounded-full bg-[#A78BFA]" aria-hidden="true" />
          <span>{isAr ? 'الصفحة غير موجودة' : 'PAGE NOT FOUND'}</span>
        </span>

        <h1 className="font-heading font-bold text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-4">
          {isAr
            ? 'يبدو أن هذه الصفحة غير متوفرة.'
            : 'Looks like this page is lost.'}
        </h1>

        <p className="text-[16px] leading-[26px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 max-w-lg mx-auto mb-10">
          {isAr
            ? 'يمكنك العودة إلى الصفحة الرئيسية واستكشاف خدمات The Social Club.'
            : "Don't worry, let's get you back to growing your business."}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={localizePath('/', lang)} variant="primary" size="lg" id="not-found-home-btn">
            {isAr ? 'العودة للرئيسية' : 'Back to Home'}
          </Button>
          <Button href={`${localizePath('/', lang)}#contact`} variant="outline" size="lg" id="not-found-contact-btn">
            {isAr ? 'تواصل معنا' : 'Contact Us'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
