import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { goToFreeAuditForm } from '../../utils/contactHelper';
import Button from './Button';

const STORAGE_KEY = 'tsc_exit_popup_seen';

const ExitIntentPopup: React.FC = () => {
  const { lang } = useApp();
  const [isVisible, setIsVisible] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    if (typeof window === 'undefined') return;
    // Desktop exit-intent only: never on mobile or touch-only devices, max once per visitor
    if (window.innerWidth < 1024 || !window.matchMedia('(hover: hover)').matches) return;
    if (localStorage.getItem(STORAGE_KEY) === '1') return;

    let armed = false;
    // Arm only after user has interacted/settled so page load or language switch never triggers it
    const armTimer = setTimeout(() => {
      armed = true;
    }, 5000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (!armed) return;
      if (e.clientY > 10) return;
      if (localStorage.getItem(STORAGE_KEY) === '1') return;

      localStorage.setItem(STORAGE_KEY, '1');
      setIsVisible(true);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      clearTimeout(armTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsVisible(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  const content = {
    en: {
      eyebrow: 'BEFORE YOU GO',
      headline: 'Get a free audit of your page.',
      desc: "Send us your Instagram or website. Within 48 hours, we'll send you 3 quick wins you can use right away, whether you work with us or not.",
      cta: 'Get My Free Audit →',
      whatsapp: 'Or chat with us on WhatsApp',
      dismiss: 'No thanks',
    },
    ar: {
      eyebrow: 'قبل أن تغادر',
      headline: 'احصل على تدقيق مجاني لصفحتك.',
      desc: 'أرسل لنا رابط Instagram أو موقعك الإلكتروني. خلال 48 ساعة سنرسل لك 3 خطوات سريعة وعملية يمكنك تطبيقها فوراً، سواء عملت معنا أم لا.',
      cta: 'احصل على تدقيقي المجاني ←',
      whatsapp: 'أو تواصل معنا عبر واتساب',
      dismiss: 'لا شكراً',
    },
  };

  const t = content[lang];

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && setIsVisible(false)}
      className="fixed inset-0 z-[9999] bg-[#1E1E1E]/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.headline}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="w-full max-w-md rounded-3xl bg-[#FAF4EC] dark:bg-[#1E1E1E] border-[1.5px] border-[#1E1E1E]/15 dark:border-[#FAF4EC]/15 p-8 relative shadow-2xl">
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          aria-label={isAr ? 'إغلاق' : 'Close'}
          className={`absolute top-5 ${
            isAr ? 'left-5' : 'right-5'
          } w-9 h-9 rounded-full border border-[#1E1E1E]/20 dark:border-[#FAF4EC]/25 flex items-center justify-center text-[#1E1E1E] dark:text-[#FAF4EC] cursor-pointer`}
        >
          <X size={16} />
        </button>

        <span className="inline-flex items-center gap-2 font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-4">
          <span className="w-2 h-2 rounded-full bg-[#A78BFA]" aria-hidden="true" />
          <span>{t.eyebrow}</span>
        </span>

        <h2 className="font-heading text-[28px] leading-[32px] font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-3">
          {t.headline}
        </h2>

        <p className="text-[16px] leading-[26px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 mb-6">
          {t.desc}
        </p>

        <div className="flex flex-col items-center gap-4">
          <Button
            href="#contact"
            variant="primary"
            size="lg"
            id="exit-popup-cta"
            className="w-full"
            onClick={(e) => {
              e.preventDefault();
              setIsVisible(false);
              setTimeout(() => goToFreeAuditForm(), 150);
            }}
          >
            {t.cta}
          </Button>

          <a
            id="exit-popup-whatsapp"
            href="https://wa.me/201043971900?text=Hi,%20I'd%20like%20a%20free%20audit%20of%20my%20page"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#1E1E1E] dark:text-[#FAF4EC] underline underline-offset-4 hover:text-[#1E1E1E]/80"
          >
            {t.whatsapp}
          </a>

          <button
            type="button"
            id="exit-popup-dismiss"
            onClick={() => setIsVisible(false)}
            className="text-xs font-medium text-[#1E1E1E]/75 dark:text-[#FAF4EC]/75 underline underline-offset-2 cursor-pointer"
          >
            {t.dismiss}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExitIntentPopup;
