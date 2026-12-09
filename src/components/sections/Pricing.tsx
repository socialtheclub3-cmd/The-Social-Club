import React from 'react';
import { Check, Sparkles, Zap, Layers } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const Pricing: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].pricing;
  const isAr = lang === 'ar';

  const plans = [
    {
      id: 'starter-social',
      key: 'plan1',
      data: t.plan1,
      icon: Zap,
      accent: '#FF8FB1',
      popular: false,
    },
    {
      id: 'growth',
      key: 'plan2',
      data: t.plan2,
      icon: Sparkles,
      accent: '#A78BFA',
      popular: true,
    },
    {
      id: 'full-stack',
      key: 'plan3',
      data: t.plan3,
      icon: Layers,
      accent: '#7ED6B7',
      popular: false,
    },
  ];

  const handleSelectPlan = (planName: string) => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      const textarea = document.getElementById('contact-message') as HTMLTextAreaElement | null;
      if (textarea) {
        textarea.value = isAr
          ? `مرحباً، أود الاستفسار عن مسار (${planName}) وحجز مكالمة مجانية مدتها 30 دقيقة.`
          : `Hi, I'd like to discuss the ${planName} track and book a free 30-minute call.`;
        textarea.focus();
      }
    }
  };

  return (
    <section
      id="pricing"
      className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Pricing tracks"
    >
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <SectionHeading
            eyebrow={t.badge}
            title={t.title}
            subtitle={t.subtitle}
            align="center"
          />
        </AnimatedSection>

        {/* Cream Cards on Cream BG */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const Icon = plan.icon;

            return (
              <AnimatedSection key={plan.id} delay={idx * 80} className="flex w-full">
                <TiltCard className="w-full h-full flex">
                  <div
                    className={`w-full h-full rounded-3xl p-8 flex flex-col justify-between relative bg-[#FAF4EC] dark:bg-[#1E1E1E] ${
                      plan.popular
                        ? 'border-2 border-[#A78BFA] lg:-translate-y-2'
                        : 'border-[1.5px] border-[#1E1E1E]/15 dark:border-[#FAF4EC]/15'
                    }`}
                  >
                    {/* Popular Badge: solid lavender pill with charcoal text */}
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#A78BFA] text-[#1E1E1E] font-label text-[11px] whitespace-nowrap">
                        {t.popularBadge}
                      </div>
                    )}

                    <div>
                      {/* Header */}
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center"
                          style={{ backgroundColor: plan.accent }}
                        >
                          <Icon size={20} className="text-[#1E1E1E]" strokeWidth={2.2} />
                        </div>
                        <span className="font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC]">
                          {isAr ? `المسار 0${idx + 1}` : `TRACK 0${idx + 1}`}
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                        {plan.data.name}
                      </h3>
                      <p className="text-[15px] leading-[24px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 min-h-[48px] mb-5">
                        {plan.data.tagline}
                      </p>

                      {/* Small Jost label replacing big "Custom Quote" */}
                      <div className="mb-6 pb-5 border-b border-[#1E1E1E]/12 dark:border-[#FAF4EC]/15">
                        <p className="text-xs font-medium text-[#1E1E1E] dark:text-[#FAF4EC]">
                          {isAr
                            ? 'يُحدد السعر بعد مكالمة مجانية 30 دقيقة'
                            : 'Price shared after a free 30-min call'}
                        </p>
                      </div>

                      {/* Features list */}
                      <ul className="space-y-3 mb-8">
                        {plan.data.features.map((feature, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-3 text-[15px] leading-[24px] text-[#1E1E1E] dark:text-[#FAF4EC]"
                          >
                            <div
                              className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                              style={{ backgroundColor: plan.accent }}
                            >
                              <Check size={11} className="text-[#1E1E1E]" strokeWidth={3} />
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pill button with ONE arrow only */}
                    <div>
                      <button
                        type="button"
                        onClick={() => handleSelectPlan(plan.data.name)}
                        className={`w-full py-3.5 px-6 rounded-full font-label transition-colors duration-200 flex items-center justify-center cursor-pointer ${
                          plan.popular
                            ? 'bg-[#A78BFA] text-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-[#FAF4EC] dark:hover:bg-[#FAF4EC] dark:hover:text-[#1E1E1E]'
                            : 'bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#A78BFA] hover:text-[#1E1E1E] dark:bg-[#FAF4EC] dark:text-[#1E1E1E] dark:hover:bg-[#A78BFA]'
                        }`}
                      >
                        {t.planCta}
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Note under the cards */}
        <AnimatedSection delay={160} className="mt-10 max-w-3xl mx-auto">
          <div className="p-5 rounded-3xl bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15 text-center">
            <p className="text-[15px] leading-[24px] text-[#1E1E1E] dark:text-[#FAF4EC] font-medium">
              {t.note}
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Pricing;
