import React from 'react';
import { Check, Sparkles, Zap, Layers, ArrowRight, ArrowLeft } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const Pricing: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].pricing;
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const plans = [
    {
      id: 'starter-social',
      key: 'plan1',
      data: t.plan1,
      icon: Zap,
      accent: '#FF8A3D',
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
      className="section-padding bg-[#FBF6EF] dark:bg-[#121212] overflow-hidden transition-colors duration-300 relative"
      aria-label="Pricing tracks"
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#A78BFA]/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="container-custom relative z-10">
        <AnimatedSection className="text-center mb-12">
          <SectionHeading
            eyebrow={t.badge}
            title={t.title}
            subtitle={t.subtitle}
            align="center"
          />
        </AnimatedSection>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan, idx) => {
            const Icon = plan.icon;

            return (
              <AnimatedSection key={plan.id} delay={idx * 120} className="flex w-full">
                <TiltCard className="w-full h-full flex">
                  <div
                    className={`w-full h-full rounded-3xl p-8 transition-all duration-500 flex flex-col justify-between relative ${
                      plan.popular
                        ? 'bg-white dark:bg-[#1E1E1E] border-2 border-[#A78BFA] shadow-xl shadow-[#A78BFA]/10 lg:-translate-y-3'
                        : 'bg-white dark:bg-[#181818] border border-[#1E1E1E]/8 dark:border-white/10 shadow-sm hover:border-[#1E1E1E]/20 dark:hover:border-white/20'
                    }`}
                  >
                    {/* Popular Badge */}
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#FF8FB1] text-white font-black text-[11px] tracking-wider uppercase shadow-md flex items-center gap-1.5 whitespace-nowrap">
                        <Sparkles size={12} />
                        {t.popularBadge}
                      </div>
                    )}

                    <div>
                      {/* Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div
                          className="w-12 h-12 rounded-2xl flex items-center justify-center"
                          style={{ backgroundColor: `${plan.accent}18` }}
                        >
                          <Icon size={22} style={{ color: plan.accent }} />
                        </div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#1E1E1E]/40 dark:text-white/40">
                          {isAr ? `المسار 0${idx + 1}` : `Track 0${idx + 1}`}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-[#1E1E1E] dark:text-white mb-2">
                        {plan.data.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#1E1E1E]/65 dark:text-white/65 leading-relaxed min-h-[40px] mb-6">
                        {plan.data.tagline}
                      </p>

                      {/* Price Display */}
                      <div className="mb-6 pb-6 border-b border-[#1E1E1E]/8 dark:border-white/10">
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-2xl font-black tracking-tight text-[#1E1E1E] dark:text-white">
                            {isAr ? 'تسعير مخصص' : 'Custom Quote'}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#1E1E1E]/55 dark:text-white/55 mt-1">
                          {isAr
                            ? 'يُحدد السعر الواضح بعد مكالمة الـ 30 دقيقة المجانية'
                            : 'Clear monthly scope & price shared after your free 30-min call'}
                        </p>
                      </div>

                      {/* Features list */}
                      <ul className="space-y-3.5 mb-8">
                        {plan.data.features.map((feature, fIdx) => (
                          <li
                            key={fIdx}
                            className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-[#1E1E1E]/80 dark:text-white/80"
                          >
                            <div
                              className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                              style={{ backgroundColor: `${plan.accent}25` }}
                            >
                              <Check size={11} style={{ color: plan.accent }} strokeWidth={3} />
                            </div>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action CTA */}
                    <div>
                      <button
                        type="button"
                        onClick={() => handleSelectPlan(plan.data.name)}
                        className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                          plan.popular
                            ? 'bg-[#A78BFA] hover:bg-[#906fe7] text-[#1E1E1E] shadow-md shadow-[#A78BFA]/30 hover:scale-[1.02]'
                            : 'bg-[#1E1E1E]/5 dark:bg-white/10 hover:bg-[#1E1E1E] dark:hover:bg-white hover:text-white dark:hover:text-[#121212] text-[#1E1E1E] dark:text-white'
                        }`}
                      >
                        <span>{t.planCta}</span>
                        <ArrowIcon size={16} />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Note under the cards */}
        <AnimatedSection delay={300} className="mt-12 max-w-3xl mx-auto">
          <div className="p-4 sm:p-5 rounded-2xl bg-[#A78BFA]/10 border border-[#A78BFA]/20 text-center">
            <p className="text-xs sm:text-sm text-[#1E1E1E]/80 dark:text-white/80 leading-relaxed font-medium">
              {t.note}
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Pricing;
