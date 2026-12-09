import React from 'react';
import { Compass, Zap, FileBarChart2, CreditCard } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const TrustIntro: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].trust;

  const servicePills = [
    { short: 'MARKETING', full: 'Digital Marketing', bg: '#FF8FB1' },
    { short: 'WEB', full: 'Web Development', bg: '#FFD166' },
    { short: 'LEADS', full: 'Lead Generation', bg: '#7ED6B7' },
  ];

  const promises = [
    { title: t.promise1Title, desc: t.promise1Desc, icon: Compass, color: '#A78BFA' },
    { title: t.promise2Title, desc: t.promise2Desc, icon: Zap, color: '#FF8FB1' },
    { title: t.promise3Title, desc: t.promise3Desc, icon: FileBarChart2, color: '#FFD166' },
    { title: t.promise4Title, desc: t.promise4Desc, icon: CreditCard, color: '#7ED6B7' },
  ];

  return (
    <section
      id="trust"
      className="section-padding bg-[#1E1E1E] text-[#FAF4EC] overflow-hidden"
      aria-label="Agency introduction"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Statement */}
          <AnimatedSection direction="left">
            <span className="inline-flex items-center gap-2 font-label text-[#A78BFA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#A78BFA]" aria-hidden="true" />
              <span>{t.pill}</span>
            </span>

            <h2 className="font-heading font-bold text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] text-[#FAF4EC] mb-6">
              <span>{t.headlineStart}</span>{' '}
              <span className="accent-word">{t.headlineAccent}</span>
            </h2>

            <p className="text-[16px] leading-[26px] text-[#FAF4EC]/90 mb-8 max-w-xl">
              {t.description}
            </p>

            {/* Filled service pills matching hero */}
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
          </AnimatedSection>

          {/* Right: Four Merged Cards */}
          <AnimatedSection direction="right" delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {promises.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-3xl border border-[#FAF4EC]/12 bg-[#1E1E1E] flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-1"
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon size={20} className="text-[#1E1E1E]" strokeWidth={2.2} />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#FAF4EC] mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-[24px] text-[#FAF4EC]/85">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default TrustIntro;
