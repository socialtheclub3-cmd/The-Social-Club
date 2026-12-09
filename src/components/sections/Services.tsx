import React from 'react';
import { Megaphone, Code2, Target, Check } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import TiltCard from '../ui/TiltCard';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { goToFreeAuditForm } from '../../utils/contactHelper';

const iconMap: Record<string, React.ReactNode> = {
  megaphone: <Megaphone size={22} />,
  code: <Code2 size={22} />,
  target: <Target size={22} />,
};

const Services: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].services;

  // Social Media & Paid Ads = PINK, Websites = YELLOW, Lead Generation = MINT. All text = CHARCOAL.
  const serviceList = [
    {
      number: '01',
      icon: 'megaphone',
      title: t.s1Title,
      description: t.s1Desc,
      deliverables: [t.s1Feature1, t.s1Feature2, t.s1Feature3],
      bg: '#FF8FB1',
    },
    {
      number: '02',
      icon: 'code',
      title: t.s2Title,
      description: t.s2Desc,
      deliverables: [t.s2Feature1, t.s2Feature2, t.s2Feature3],
      bg: '#FFD166',
    },
    {
      number: '03',
      icon: 'target',
      title: t.s3Title,
      description: t.s3Desc,
      deliverables: [t.s3Feature1, t.s3Feature2, t.s3Feature3],
      bg: '#7ED6B7',
    },
  ];

  return (
    <section
      id="services"
      className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Services"
    >
      <div className="container-custom">
        <AnimatedSection className="mb-12">
          <SectionHeading
            eyebrow={t.badge}
            title={t.title}
            subtitle={t.subtitle}
            align="left"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {serviceList.map((service, i) => (
            <AnimatedSection key={service.number} delay={i * 80}>
              <TiltCard className="h-full">
                <div
                  style={{ backgroundColor: service.bg }}
                  className="rounded-3xl p-8 h-full flex flex-col card-lift text-[#1E1E1E]"
                >
                  {/* Top row: Icon + clean uncropped number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#1E1E1E]/10 text-[#1E1E1E] flex items-center justify-center">
                      {iconMap[service.icon]}
                    </div>
                    <span className="font-heading text-2xl font-bold text-[#1E1E1E]">
                      {service.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="font-heading text-2xl font-bold mb-3 leading-snug text-[#1E1E1E]">
                      {service.title}
                    </h3>
                    <p className="text-[16px] leading-[26px] mb-6 text-[#1E1E1E]">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-8" aria-label={`Deliverables for ${service.title}`}>
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[14px] font-medium text-[#1E1E1E]"
                        >
                          <span className="w-5 h-5 rounded-full flex items-center justify-center bg-[#1E1E1E] text-[#FAF4EC] flex-shrink-0">
                            <Check size={11} strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA pill with ONE arrow only */}
                  <div>
                    <a
                      href="#contact"
                      onClick={goToFreeAuditForm}
                      className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-label bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#FAF4EC] hover:text-[#1E1E1E] transition-colors"
                    >
                      {t.exploreService}
                    </a>
                  </div>
                </div>
              </TiltCard>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
