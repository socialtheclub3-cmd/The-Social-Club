import React from 'react';
import { Clock, Check } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { goToFreeAuditForm } from '../../utils/contactHelper';

const FreeAudit: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].freeAudit;

  return (
    <section
      id="free-audit"
      className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Free page audit"
    >
      <div className="container-custom">
        <AnimatedSection>
          {/* Blush card on Cream background */}
          <div className="max-w-4xl mx-auto rounded-3xl bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15 p-8 sm:p-12 lg:p-14 text-center">
            <span className="inline-flex items-center gap-2 font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#A78BFA]" aria-hidden="true" />
              <span>{t.badge}</span>
            </span>

            <h2 className="font-heading font-bold text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-5">
              {t.title}
            </h2>

            <p className="text-[16px] leading-[26px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 max-w-2xl mx-auto mb-8">
              {t.body}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#1E1E1E] dark:text-[#FAF4EC] mb-8">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF4EC] dark:bg-[#1E1E1E] border border-[#1E1E1E]/12 dark:border-[#FAF4EC]/20">
                <Clock size={14} className="text-[#1E1E1E] dark:text-[#FF8A3D]" />
                {isAr ? 'خلال 48 ساعة' : 'Delivered within 48 hours'}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF4EC] dark:bg-[#1E1E1E] border border-[#1E1E1E]/12 dark:border-[#FAF4EC]/20">
                <Check size={14} className="text-[#1E1E1E] dark:text-[#7ED6B7]" />
                {isAr ? '3 خطوات عملية سريعة بدون أي التزام' : '3 actionable quick wins · Zero obligation'}
              </span>
            </div>

            <Button
              href="#contact"
              variant="primary"
              size="lg"
              id="free-audit-cta"
              onClick={goToFreeAuditForm}
            >
              {t.cta}
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FreeAudit;
