import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, DollarSign, Target, Megaphone, Code2 } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import CaseStudyModal, { type CaseStudy } from '../ui/CaseStudyModal';
import { caseStudyService } from '../../services/caseStudyService';
import type { StorableCaseStudy, ResultIconKey } from '../../data/caseStudyData';
import { goToFreeAuditForm } from '../../utils/contactHelper';

const ICON_MAP: Record<ResultIconKey, React.ElementType> = {
  TrendingUp,
  Users,
  DollarSign,
  Target,
};

const SERVICE_COLOR_PALETTE = ['#FF8FB1', '#7ED6B7', '#FFD166'];
const SERVICE_ICON_PALETTE = [Megaphone, Target, Code2];

function getFlatServiceColor(cs: StorableCaseStudy, index: number): string {
  const cat = `${cs.category} ${cs.industry}`.toLowerCase();
  if (cat.includes('social') || cat.includes('café') || cat.includes('cafe') || cat.includes('marketing')) {
    return '#FF8FB1'; // Pink = Digital Marketing
  }
  if (cat.includes('funnel') || cat.includes('lead') || cat.includes('clinic')) {
    return '#7ED6B7'; // Mint = Lead Generation
  }
  if (cat.includes('web') || cat.includes('store') || cat.includes('e-commerce') || cat.includes('full stack')) {
    return '#FFD166'; // Yellow = Web Development
  }
  return SERVICE_COLOR_PALETTE[index % SERVICE_COLOR_PALETTE.length];
}

function getServiceVisualIcon(color: string, index: number): React.ElementType {
  if (color === '#FF8FB1') return Megaphone;
  if (color === '#7ED6B7') return Target;
  if (color === '#FFD166') return Code2;
  return SERVICE_ICON_PALETTE[index % SERVICE_ICON_PALETTE.length];
}

function toModalCaseStudy(cs: StorableCaseStudy, flatColor: string): CaseStudy {
  return {
    ...cs,
    gradient: flatColor,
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

  const projectItems = caseStudies.map((cs, index) => {
    const isConcept = cs.isConcept !== false;
    const flatColor = getFlatServiceColor(cs, index);
    return {
      ...cs,
      isConcept,
      flatColor,
      VisualIcon: getServiceVisualIcon(flatColor, index),
      badgeLabel: isConcept ? 'CONCEPT' : isAr ? 'مشروع عميل' : 'CLIENT WORK',
      businessType: isAr ? cs.categoryAr : cs.category,
      description: isAr
        ? cs.descriptionAr || cs.challengeAr.slice(0, 110) + '…'
        : cs.description || cs.challenge.slice(0, 120) + '…',
      whatWeMade: isAr
        ? cs.deliverableSummaryAr || cs.deliverablesAr.slice(0, 3).join(' · ')
        : cs.deliverableSummary || cs.deliverables.slice(0, 3).join(' · '),
    };
  });

  return (
    <>
      <section
        id="work"
        className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
        aria-label="Concept work and portfolio"
      >
        <div className="container-custom">
          <div className="mb-12 max-w-3xl">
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
            {projectItems.map((project, i) => {
              const Icon = project.VisualIcon;
              return (
                <AnimatedSection key={project.id} delay={i * 80}>
                  <article className="group rounded-3xl overflow-hidden bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 card-lift flex flex-col h-full">
                    {/* Flat solid colour block in service colour — NO gradient, NO repeated title */}
                    <div
                      className="relative aspect-[16/10] flex items-center justify-center p-6"
                      style={{ backgroundColor: project.flatColor }}
                    >
                      {project.logo ? (
                        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#FAF4EC] flex items-center justify-center p-2">
                          <img
                            src={project.logo}
                            alt={isAr ? project.nameAr : project.name}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-2xl bg-[#FAF4EC] text-[#1E1E1E] flex items-center justify-center">
                          <Icon size={28} strokeWidth={2.2} />
                        </div>
                      )}

                      {/* CONCEPT tag: charcoal pill, cream text */}
                      <span
                        className={`absolute top-4 ${
                          isAr ? 'right-4' : 'left-4'
                        } bg-[#1E1E1E] text-[#FAF4EC] font-label text-[11px] px-3.5 py-1.5 rounded-full`}
                      >
                        {project.badgeLabel}
                      </span>
                    </div>

                    {/* Card Info */}
                    <div className="p-6 flex flex-col flex-1">
                      {/* Category label coloured by service */}
                      <div className="mb-3">
                        <span
                          style={{ backgroundColor: project.flatColor }}
                          className="inline-block rounded-full px-3 py-1 text-[11px] font-semibold text-[#1E1E1E]"
                        >
                          {project.businessType}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                        {isAr ? project.nameAr : project.name}
                      </h3>

                      <p className="text-[15px] leading-[24px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 flex-1 mb-4">
                        {project.description}
                      </p>

                      {project.whatWeMade && (
                        <div className="px-4 py-3 rounded-2xl bg-[#FAF4EC] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15 mb-5">
                          <p className="font-label text-[10px] text-[#1E1E1E] dark:text-[#A78BFA] mb-1">
                            {isAr ? 'ما صممناه' : 'WHAT WE MADE'}
                          </p>
                          <p className="text-xs font-medium text-[#1E1E1E] dark:text-[#FAF4EC]">
                            {project.whatWeMade}
                          </p>
                        </div>
                      )}

                      {/* Pill button with ONE arrow only */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setActiveStudy(toModalCaseStudy(project, project.flatColor))}
                          className="inline-flex items-center justify-center px-5 py-2.5 rounded-full font-label bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#A78BFA] hover:text-[#1E1E1E] dark:bg-[#A78BFA] dark:text-[#1E1E1E] dark:hover:bg-[#FAF4EC] transition-colors cursor-pointer"
                          aria-label={`${t.viewProject} ${isAr ? project.nameAr : project.name}`}
                        >
                          {project.isConcept
                            ? t.viewProject
                            : isAr
                            ? 'اقرأ دراسة الحالة ←'
                            : 'View Case Study →'}
                        </button>
                      </div>
                    </div>
                  </article>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Link under the section (no extra empty whitespace below) */}
          <div className="mt-10 text-center">
            <a
              href="#contact"
              onClick={goToFreeAuditForm}
              className="inline-flex items-center justify-center text-sm sm:text-base font-semibold text-[#1E1E1E] dark:text-[#FAF4EC] underline underline-offset-4 hover:text-[#1E1E1E]/75 dark:hover:text-[#A78BFA] transition-colors"
            >
              {t.viewAllBtn}
            </a>
          </div>
        </div>
      </section>

      {/* Concept / Case Study Modal */}
      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </>
  );
};

export default OurWork;
