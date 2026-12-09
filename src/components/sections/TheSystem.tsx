import React from 'react';
import { ArrowDown } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const TheSystem: React.FC = () => {
  const { lang } = useApp();
  const t = translations[lang].theSystem;

  // Step dots: pink, yellow, mint
  const stages = [
    {
      num: t.step1Num,
      label: t.step1Title,
      description: t.step1Desc,
      color: '#FF8FB1',
    },
    {
      num: t.step2Num,
      label: t.step2Title,
      description: t.step2Desc,
      color: '#FFD166',
    },
    {
      num: t.step3Num,
      label: t.step3Title,
      description: t.step3Desc,
      color: '#7ED6B7',
    },
  ];

  return (
    <section
      id="system"
      className="section-padding bg-[#A78BFA] text-[#1E1E1E] overflow-hidden"
      aria-label="Our growth system"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Heading */}
          <AnimatedSection direction="left">
            <SectionHeading
              eyebrow={t.badge}
              title={t.title}
              surface="lavender"
            />
            <p className="text-[#1E1E1E] text-[16px] leading-[26px] mt-5 max-w-md">
              {lang === 'ar'
                ? 'أغلب الوكالات تكتفي بنشر إعلانات أو بوستات. نحن نصمم منظومة النمو بالكامل — من الظهور الأول وحتى الحجز والبيع — لتعمل كل خطوة بتناغم تام.'
                : 'Most agencies stop at content or ads. We build the entire growth engine — from the first impression to the closed deal — so every piece works together seamlessly.'}
            </p>
            <div className="mt-7 p-6 rounded-3xl bg-[#FAF4EC] text-[#1E1E1E]">
              <p className="font-label text-[#1E1E1E] mb-2">
                {lang === 'ar' ? 'القيمة الحقيقية لمنظومتنا' : 'WHY IT MATTERS'}
              </p>
              <p className="text-[15px] leading-[24px] text-[#1E1E1E]">
                {lang === 'ar'
                  ? 'عندما يتكامل Digital Marketing مع موقعك ومسارات Leads، تتحسن جودة الطلبات وتنمو علامتك بشكل أسرع.'
                  : 'When marketing, web presence and automated lead funnels are built together, they convert better, reduce customer acquisition cost, and scale faster.'}
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Cream Step Cards */}
          <AnimatedSection direction="right" delay={100}>
            <div className="flex flex-col items-center gap-0">
              {stages.map((stage, i) => (
                <div key={stage.num} className="flex flex-col items-center w-full max-w-md">
                  <div className="w-full flex items-start gap-4 p-6 rounded-3xl bg-[#FAF4EC] text-[#1E1E1E]">
                    <div
                      className="w-4 h-4 rounded-full mt-1.5 flex-shrink-0 border border-[#1E1E1E]/20"
                      style={{ backgroundColor: stage.color }}
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <h3 className="font-heading text-lg font-bold text-[#1E1E1E]">
                          {stage.label}
                        </h3>
                        <span className="font-heading text-sm font-bold text-[#1E1E1E]">
                          {stage.num}
                        </span>
                      </div>
                      <p className="text-[15px] leading-[24px] text-[#1E1E1E]">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  {i < stages.length - 1 && (
                    <div className="my-2 flex items-center justify-center text-[#1E1E1E]" aria-hidden="true">
                      <ArrowDown size={18} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default TheSystem;
