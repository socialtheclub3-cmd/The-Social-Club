import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].faq;

  const faqs = [
    { question: t.q1, answer: t.a1 },
    { question: t.q2, answer: t.a2 },
    { question: t.q3, answer: t.a3 },
    { question: t.q4, answer: t.a4 },
    { question: t.q5, answer: t.a5 },
    { question: t.q6, answer: t.a6 },
    { question: t.q7, answer: t.a7 },
    { question: t.q8, answer: t.a8 },
  ];

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section
      id="faq"
      className="section-padding bg-[#FBE3E0] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Frequently asked questions"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Heading */}
          <AnimatedSection direction="left" className="lg:col-span-1">
            <SectionHeading
              eyebrow={t.badge}
              title={t.title}
              align="left"
              surface="blush"
            />
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center mt-6 text-sm font-semibold text-[#1E1E1E] dark:text-[#A78BFA] underline underline-offset-4"
            >
              {isAr ? 'لديك استفسار آخر؟ تحدث معنا مباشرة ←' : "Still have questions? Let's talk →"}
            </a>
          </AnimatedSection>

          {/* Right: Cream Accordion Cards with Charcoal Pill Toggles */}
          <AnimatedSection delay={80} className="lg:col-span-2">
            <div className="flex flex-col gap-3.5" role="list">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={i}
                    className={`bg-[#FAF4EC] dark:bg-[#1E1E1E] rounded-3xl border transition-colors duration-200 ${
                      isOpen
                        ? 'border-[#1E1E1E] dark:border-[#A78BFA]'
                        : 'border-[#1E1E1E]/12 dark:border-[#FAF4EC]/15'
                    }`}
                    role="listitem"
                  >
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      className="w-full text-start flex items-center justify-between gap-4 p-5 cursor-pointer"
                      aria-expanded={isOpen}
                      id={`faq-btn-${i}`}
                      aria-controls={`faq-panel-${i}`}
                    >
                      <span className="font-heading text-base sm:text-lg font-semibold text-[#1E1E1E] dark:text-[#FAF4EC] leading-snug">
                        {faq.question}
                      </span>
                      <span
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#A78BFA] text-[#1E1E1E]'
                            : 'bg-[#1E1E1E] text-[#FAF4EC] dark:bg-[#FAF4EC] dark:text-[#1E1E1E]'
                        }`}
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        className="px-5 pb-5"
                      >
                        <p className="text-[15px] leading-[25px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 border-t border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 pt-4">
                          {faq.answer}
                        </p>
                      </div>
                    )}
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

export default FAQ;
