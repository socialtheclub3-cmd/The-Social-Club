import React from 'react';
import Button from '../ui/Button';
import AnimatedSection from '../ui/AnimatedSection';
import SparkCluster from '../ui/SparkCluster';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { goToFreeAuditForm } from '../../utils/contactHelper';

const FinalCTA: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].finalCta;

  return (
    <section
      id="cta"
      className="relative overflow-hidden section-padding bg-[#A78BFA] text-[#1E1E1E]"
      aria-label="Call to action"
    >
      <div className="container-custom relative z-10 text-center">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 mb-5 font-label text-[#1E1E1E]">
            <span className="w-2 h-2 rounded-full bg-[#1E1E1E]" aria-hidden="true" />
            <span>{t.badge}</span>
          </span>

          <h2 className="font-heading font-bold text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] text-[#1E1E1E] mb-5 max-w-3xl mx-auto">
            <span>{t.titleStart}</span>{' '}
            <span className="accent-word !text-[#1E1E1E] mx-1">{t.titleAccent}</span>{' '}
            <span>{t.titleEnd}</span>
            <SparkCluster
              size="sm"
              className={`align-top -mt-2 ${isAr ? 'mr-1.5 -scale-x-100' : 'ml-1.5'}`}
            />
          </h2>

          <p className="text-[16px] leading-[26px] text-[#1E1E1E] max-w-xl mx-auto mb-9">
            {t.desc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            {/* Primary charcoal pill with cream text on lavender section */}
            <Button
              href="#contact"
              variant="primary"
              size="lg"
              id="final-cta-btn"
              className="dark:!bg-[#1E1E1E] dark:!text-[#FAF4EC] hover:!bg-[#FAF4EC] hover:!text-[#1E1E1E]"
              onClick={goToFreeAuditForm}
            >
              {t.ctaBtn}
            </Button>
            <a
              href="mailto:socialtheclub.3@gmail.com"
              className="text-sm font-semibold text-[#1E1E1E] underline underline-offset-4 hover:opacity-80 transition-opacity"
            >
              {t.emailUs}
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FinalCTA;
