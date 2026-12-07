import React from 'react';
import { Compass, FileBarChart2, CreditCard, Layers } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const TrustIntro: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].trust;
  const th = translations[lang].hero;

  const indicators = [
    { label: th.marketing, color: '#1E1E1E', bg: 'rgba(30,30,30,0.1)' },
    { label: th.web, color: '#FF8A3D', bg: 'rgba(255,138,61,0.12)' },
    { label: th.leads, color: '#7ED6B7', bg: 'rgba(126,214,183,0.12)' },
  ];

  const promises = [
    { title: t.promise1Title, desc: t.promise1Desc, icon: Compass, color: '#A78BFA' },
    { title: t.promise2Title, desc: t.promise2Desc, icon: FileBarChart2, color: '#FF8FB1' },
    { title: t.promise3Title, desc: t.promise3Desc, icon: CreditCard, color: '#FFD166' },
    { title: t.promise4Title, desc: t.promise4Desc, icon: Layers, color: '#7ED6B7' },
  ];

  return (
    <section
      id="trust"
      className="brand-gradient-bg py-20 lg:py-28 overflow-hidden transition-colors duration-300"
      aria-label="Agency introduction"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Statement */}
          <AnimatedSection direction="left">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#1E1E1E] mb-4">
              {t.pill}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-[1.2] mb-6">
              {t.headline}
              <br />
              <span className="text-[#1E1E1E]">{t.highlight}</span>
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed mb-8 max-w-xl">
              {t.description}
            </p>
            <div className="flex gap-3 flex-wrap">
              {indicators.map((ind) => (
                <div
                  key={ind.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full"
                  style={{ background: ind.bg }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: ind.color }}
                  />
                  <span className="text-xs font-bold uppercase tracking-widest" style={{ color: ind.color }}>
                    {ind.label}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Right: Four Promises */}
          <AnimatedSection direction="right" delay={150}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {promises.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 flex flex-col gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${item.color}28`, border: `1px solid ${item.color}55` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white mb-1">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{item.desc}</p>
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
