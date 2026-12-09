import React from 'react';
import Button from '../ui/Button';
import SparkCluster from '../ui/SparkCluster';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { goToFreeAuditForm } from '../../utils/contactHelper';

const Hero: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].hero;

  const handleScroll = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const servicePills = [
    { short: 'MARKETING', full: 'Digital Marketing', bg: '#FF8FB1' },
    { short: 'WEB', full: 'Web Development', bg: '#FFD166' },
    { short: 'LEADS', full: 'Lead Generation', bg: '#7ED6B7' },
  ];

  return (
    <section
      id="home"
      className="relative bg-[#FAF4EC] dark:bg-[#1E1E1E] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden transition-colors duration-300"
      aria-label="Hero section"
    >
      <div className="container-custom relative z-10">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-6">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A78BFA]" aria-hidden="true" />
            <span className="font-label text-[#1E1E1E] dark:text-[#FAF4EC]">
              {t.badge}
            </span>
          </div>

          {/* Page's ONLY H1 */}
          <h1 className="font-heading font-bold text-[40px] leading-[44px] md:text-[64px] md:leading-[64px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-6">
            <span>{t.headlineStart}</span>
            <span className="accent-word mx-1">{t.headlineAccent}</span>
            <SparkCluster
              size="md"
              className={`align-top -mt-2 ${isAr ? 'mr-1.5 -scale-x-100' : 'ml-1.5'}`}
            />
          </h1>

          {/* Subheadline */}
          <p className="text-[16px] leading-[26px] md:text-[18px] md:leading-[28px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/90 max-w-2xl mb-9">
            {t.subheadline}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Button
              href="#contact"
              variant="primary"
              size="lg"
              id="hero-cta-primary"
              onClick={goToFreeAuditForm}
            >
              {t.startProject}
            </Button>
            <Button
              href="#work"
              variant="outline"
              size="lg"
              id="hero-cta-secondary"
              onClick={handleScroll('#work')}
            >
              {t.seeWork}
            </Button>
          </div>

          {/* Service pills: one single line on mobile (375px), full labels on sm+ */}
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 sm:gap-3" dir="ltr">
            {servicePills.map((pill) => (
              <span
                key={pill.short}
                style={{ backgroundColor: pill.bg }}
                className="inline-flex items-center justify-center rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#1E1E1E] whitespace-nowrap"
              >
                <span className="sm:hidden">{pill.short}</span>
                <span className="hidden sm:inline">{pill.full}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
