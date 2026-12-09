import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { localizePath } from '../../utils/i18nRouting';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { lang } = useApp();
  const isAr = lang === 'ar';

  useEffect(() => {
    const hasConsented = localStorage.getItem('tsc_cookie_consent');
    if (!hasConsented) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleChoice = (choice: 'all' | 'necessary') => {
    localStorage.setItem('tsc_cookie_consent', choice);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label={isAr ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie preferences'}
      className="fixed bottom-0 left-0 right-0 z-[9500] bg-[#1E1E1E] text-[#FAF4EC] px-4 py-3.5 border-t border-[#FAF4EC]/15 max-h-[25vh]"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="container-custom mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#FAF4EC] leading-snug max-w-2xl">
          {isAr
            ? 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك وتحليل الزيارات. '
            : 'We use cookies to improve your experience and measure site traffic. '}
          <Link
            to={localizePath('/privacy', lang)}
            className="text-[#A78BFA] underline underline-offset-2 font-medium"
          >
            {isAr ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </Link>
        </p>

        <div className="flex items-center gap-2.5 flex-shrink-0 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => handleChoice('necessary')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-full font-label text-[11px] sm:text-[12px] border-[1.5px] border-[#FAF4EC] text-[#FAF4EC] bg-transparent hover:bg-[#FAF4EC] hover:text-[#1E1E1E] transition-colors cursor-pointer"
          >
            {isAr ? 'الضرورية فقط' : 'Only necessary'}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('all')}
            className="flex-1 sm:flex-initial px-4 py-2 rounded-full font-label text-[11px] sm:text-[12px] bg-[#A78BFA] text-[#1E1E1E] border-[1.5px] border-[#A78BFA] hover:bg-[#FAF4EC] hover:border-[#FAF4EC] transition-colors cursor-pointer"
          >
            {isAr ? 'قبول الكل' : 'Accept all'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
