import React from 'react';
import { SearchCheck, Clock, Sparkles } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const FreeAudit: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].freeAudit;

  const handleAuditClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="free-audit"
      className="section-padding bg-[#F3EBE0] dark:bg-[#161616] overflow-hidden transition-colors duration-300"
      aria-label="Free page audit"
    >
      <div className="container-custom">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto rounded-3xl bg-white dark:bg-[#1E1E1E] border border-[#1E1E1E]/8 dark:border-white/10 p-8 sm:p-12 lg:p-14 text-center shadow-sm relative overflow-hidden">
            <div
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 rounded-full opacity-15 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #A78BFA 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-[#A78BFA] mb-4">
                <SearchCheck size={15} />
                {t.badge}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#1E1E1E] dark:text-white leading-tight mb-5">
                {t.title}
              </h2>

              <p className="text-base sm:text-lg text-[#1E1E1E]/70 dark:text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
                {t.body}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-[#1E1E1E]/65 dark:text-white/65 mb-8">
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FBF6EF] dark:bg-[#262626] border border-[#1E1E1E]/8 dark:border-white/10">
                  <Clock size={14} className="text-[#FF8A3D]" />
                  {isAr ? 'خلال 48 ساعة' : 'Delivered within 48 hours'}
                </span>
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FBF6EF] dark:bg-[#262626] border border-[#1E1E1E]/8 dark:border-white/10">
                  <Sparkles size={14} className="text-[#A78BFA]" />
                  {isAr ? '3 خطوات عملية سريعة بدون أي التزام' : '3 actionable quick wins · Zero obligation'}
                </span>
              </div>

              <Button
                href="#contact"
                variant="primary"
                size="lg"
                id="free-audit-cta"
                onClick={handleAuditClick}
              >
                {t.cta}
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FreeAudit;
