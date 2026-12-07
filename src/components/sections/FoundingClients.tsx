import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const FoundingClients: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].foundingClients;

  const perks = [t.perk1, t.perk2, t.perk3];

  const handleClaimSpot = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="founding-clients"
      className="section-padding bg-[#FBF6EF] dark:bg-[#121212] overflow-hidden transition-colors duration-300"
      aria-label="Founding clients offer"
    >
      <div className="container-custom">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden bg-[#1E1E1E] dark:bg-[#181818] border border-[#A78BFA]/25 p-8 sm:p-12 lg:p-16 shadow-xl">
            {/* Soft brand glows */}
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #A78BFA 0%, transparent 70%)' }}
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-15 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #FF8FB1 0%, transparent 70%)' }}
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A78BFA]/15 border border-[#A78BFA]/30 mb-6">
                  <Sparkles size={14} className="text-[#A78BFA]" />
                  <span className="text-xs font-black uppercase tracking-[0.16em] text-[#A78BFA]">
                    {t.badge}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight mb-5">
                  {t.title}
                </h2>

                <p className="text-base text-white/75 leading-relaxed mb-6 max-w-xl">
                  {t.body}
                </p>

                <ul className="space-y-3.5 mb-6">
                  {perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 text-sm sm:text-base text-white font-semibold">
                      <CheckCircle2 size={20} className="text-[#7ED6B7] flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-8 max-w-xl">
                  {t.returnNote}
                </p>

                <Button
                  href="#contact"
                  variant="primary"
                  size="lg"
                  id="founding-spot-cta"
                  onClick={handleClaimSpot}
                >
                  {t.cta}
                </Button>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8 backdrop-blur-xs">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#FFD166] mb-4">
                    {isAr ? 'أماكن الدفعة التأسيسية' : 'FOUNDING COHORT AVAILABILITY'}
                  </p>
                  <div className="space-y-3 mb-6">
                    {[1, 2, 3].map((spot) => (
                      <div
                        key={spot}
                        className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-white/5 border border-white/10"
                      >
                        <span className="text-sm font-bold text-white">
                          {isAr ? `المكان التأسيسي #0${spot}` : `Founding Spot #0${spot}`}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#7ED6B7]">
                          <span className="w-2 h-2 rounded-full bg-[#7ED6B7] animate-pulse" />
                          {isAr ? 'متاح الآن' : 'Open'}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-white/55 leading-relaxed">
                    {isAr
                      ? 'بمجرد اكتمال أول 3 علامات تجارية، نغلق سعر العملاء المؤسسين وننتقل للأسعار الاعتيادية.'
                      : 'Once the first 3 brands are onboarded, founding-client pricing closes.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FoundingClients;
