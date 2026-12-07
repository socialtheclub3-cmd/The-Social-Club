import React, { useState, useEffect } from 'react';
import { ArrowRight, TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import CaseStudyModal, { type CaseStudy } from '../ui/CaseStudyModal';
import { caseStudyService } from '../../services/caseStudyService';
import type { StorableCaseStudy, ResultIconKey } from '../../data/caseStudyData';

const ICON_MAP: Record<ResultIconKey, React.ElementType> = {
  TrendingUp,
  Users,
  DollarSign,
  Target,
};

function toModalCaseStudy(cs: StorableCaseStudy): CaseStudy {
  return {
    ...cs,
    results: cs.results.map((r) => ({
      ...r,
      icon: ICON_MAP[r.icon] ?? TrendingUp,
    })),
  };
}

const OurWork: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].ourWork;
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [caseStudies, setCaseStudies] = useState<StorableCaseStudy[]>(() =>
    caseStudyService.getStudiesLocal()
  );

  useEffect(() => {
    const unsub = caseStudyService.subscribe(setCaseStudies);
    return () => unsub();
  }, []);

  const projectItems = caseStudies.map((cs) => {
    const isConcept = cs.isConcept !== false;
    return {
      ...cs,
      isConcept,
      badgeLabel: isConcept ? (isAr ? 'نموذج إبداعي · CONCEPT' : 'CONCEPT') : (isAr ? 'مشروع عميل' : 'CLIENT WORK'),
      businessType: isAr ? cs.categoryAr : cs.category,
      description: isAr
        ? cs.descriptionAr || cs.challengeAr.slice(0, 110) + '…'
        : cs.description || cs.challenge.slice(0, 120) + '…',
      whatWeMade: isAr
        ? cs.deliverableSummaryAr || cs.deliverablesAr.slice(0, 3).join(' · ')
        : cs.deliverableSummary || cs.deliverables.slice(0, 3).join(' · '),
      tags: isAr ? (cs.tagsAr?.filter(Boolean) ?? []) : (cs.tags?.filter(Boolean) ?? []),
    };
  });

  return (
    <>
      <section
        id="work"
        className="section-padding bg-[#FBF6EF] dark:bg-[#121212] overflow-hidden transition-colors duration-300"
        aria-label="Concept work and portfolio"
      >
        <div className="container-custom">
          <div className="mb-14 max-w-3xl">
            <AnimatedSection>
              <SectionHeading
                eyebrow={t.badge}
                title={t.title}
                subtitle={t.subtitle}
                align="left"
              />
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectItems.map((project, i) => (
              <AnimatedSection key={project.id} delay={i * 100}>
                <article className="group rounded-3xl overflow-hidden bg-white dark:bg-[#1C1C1C] border border-[#1E1E1E]/8 dark:border-white/10 card-lift flex flex-col h-full shadow-sm">
                  {/* Visual */}
                  <div className="relative aspect-[4/3] overflow-hidden" style={{ background: project.gradient }}>
                    <div className="absolute inset-6 bottom-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center p-4">
                      {project.logo ? (
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-white shadow-xl shadow-black/10 flex items-center justify-center p-2">
                          <img src={project.logo} alt={isAr ? project.nameAr : project.name} className="w-full h-full object-contain" />
                        </div>
                      ) : (
                        <div className="text-center">
                          <p className="text-white font-black text-xl leading-tight">
                            {isAr ? project.nameAr : project.name}
                          </p>
                          <p className="text-white/85 text-xs font-semibold mt-1.5">
                            {project.businessType}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Clear CONCEPT label on image */}
                    <span
                      className={`absolute top-4 ${isAr ? 'right-4' : 'left-4'} bg-[#1E1E1E]/80 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full z-10 border border-white/15`}
                    >
                      {project.badgeLabel}
                    </span>
                  </div>

                  {/* Card Info */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#A78BFA] mb-2">
                      {project.businessType}
                    </p>

                    <h3 className="text-lg font-black text-[#1E1E1E] dark:text-white mb-2">
                      {isAr ? project.nameAr : project.name}
                    </h3>

                    <p className="text-sm text-[#1E1E1E]/70 dark:text-white/70 leading-relaxed flex-1 mb-4">
                      {project.description}
                    </p>

                    {/* What we made */}
                    {project.whatWeMade && (
                      <div className="px-3.5 py-2.5 rounded-xl bg-[#FBF6EF] dark:bg-[#262626] border border-[#1E1E1E]/8 dark:border-white/10 mb-5">
                        <p className="text-[10px] font-black uppercase tracking-wider text-[#1E1E1E]/45 dark:text-white/45 mb-0.5">
                          {isAr ? 'ما صممناه' : 'What we made'}
                        </p>
                        <p className="text-xs font-bold text-[#1E1E1E]/80 dark:text-white/85">
                          {project.whatWeMade}
                        </p>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveStudy(toModalCaseStudy(project))}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#1E1E1E] dark:text-white hover:text-[#A78BFA] transition-all duration-200 group-hover:gap-3 cursor-pointer bg-transparent border-none p-0"
                      aria-label={`${t.viewProject} ${isAr ? project.nameAr : project.name}`}
                    >
                      <span>{project.isConcept ? t.viewProject : (isAr ? 'اقرأ دراسة الحالة ←' : 'View Case Study →')}</span>
                      <ArrowRight size={15} className={isAr ? 'rotate-180' : ''} />
                    </button>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          {/* Link under the section */}
          <AnimatedSection delay={200} className="mt-12 text-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-black text-[#1E1E1E] dark:text-white hover:text-[#A78BFA] transition-colors"
            >
              <span>{t.viewAllBtn}</span>
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* Concept / Case Study Modal */}
      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </>
  );
};

export default OurWork;
