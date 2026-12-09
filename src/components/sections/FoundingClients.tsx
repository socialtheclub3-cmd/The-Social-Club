import React from 'react';
import { CheckCircle2 } from 'lucide-react';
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
      className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Founding clients offer"
    >
      <div className="container-custom">
        <AnimatedSection>
          <div className="rounded-3xl bg-[#1E1E1E] text-[#FAF4EC] border border-[#FAF4EC]/15 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#A78BFA]" aria-hidden="true" />
                  <span className="font-label text-[#A78BFA]">{t.badge}</span>
                </div>

                <h2 className="font-heading font-bold text-[28px] leading-[34px] md:text-[36px] md:leading-[42px] text-[#FAF4EC] mb-5">
                  {t.title}
                </h2>

                <p className="text-[16px] leading-[26px] text-[#FAF4EC]/90 mb-6 max-w-xl">
                  {t.body}
                </p>

                <ul className="space-y-3.5 mb-6">
                  {perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-3 text-[15px] sm:text-[16px] text-[#FAF4EC] font-medium"
                    >
                      <CheckCircle2 size={20} className="text-[#7ED6B7] flex-shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-[14px] leading-[22px] text-[#FAF4EC]/80 mb-8 max-w-xl">
                  {t.returnNote}
                </p>

                {/* Lavender pill with charcoal text on charcoal card */}
                <Button
                  href="#contact"
                  variant="secondary"
                  size="lg"
                  id="founding-spot-cta"
                  onClick={handleClaimSpot}
                >
                  {t.cta}
                </Button>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[#FAF4EC]/15 p-6 sm:p-8 bg-[#1E1E1E]">
                  <p className="font-label text-[#FFD166] mb-5">
                    {isAr ? 'أماكن الدفعة التأسيسية' : 'FOUNDING COHORT'}
                  </p>
                  <div className="space-y-3 mb-6">
                    {[1, 2, 3].map((spot) => (
                      <div
                        key={spot}
                        className="flex items-center justify-between px-4 py-3.5 rounded-2xl border border-[#FAF4EC]/15"
                      >
                        <span className="text-sm font-medium text-[#FAF4EC]">
                          {isAr ? `المكان التأسيسي #0${spot}` : `Founding Spot #0${spot}`}
                        </span>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7ED6B7] text-[#1E1E1E] text-[11px] font-semibold">
                          {isAr ? 'متاح الآن' : 'Open'}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-[#FAF4EC]/80">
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
