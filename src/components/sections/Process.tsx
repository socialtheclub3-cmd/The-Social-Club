import React from 'react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const Process: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].process;

  const steps = [
    { number: '01', title: t.step1, description: t.step1Desc },
    { number: '02', title: t.step2, description: t.step2Desc },
    { number: '03', title: t.step3, description: t.step3Desc },
    { number: '04', title: t.step4, description: t.step4Desc },
  ];

  return (
    <section
      id="process"
      className="section-padding bg-[#FBE3E0] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Our process"
    >
      <div className="container-custom">
        <AnimatedSection className="mb-12 text-center">
          <SectionHeading
            eyebrow={t.badge}
            title={t.title}
            align="center"
            surface="blush"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 70}>
              <div className="flex flex-col p-6 rounded-3xl bg-[#FAF4EC] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 h-full">
                <div className="w-12 h-12 rounded-2xl bg-[#A78BFA] text-[#1E1E1E] flex items-center justify-center mb-5">
                  <span className="font-heading text-xl font-bold">{step.number}</span>
                </div>
                <h3 className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[24px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85">
                  {step.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
