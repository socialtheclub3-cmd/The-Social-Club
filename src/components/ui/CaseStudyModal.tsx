import React, { useEffect } from 'react';
import { X, CheckCircle2, BarChart3 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { goToFreeAuditForm } from '../../utils/contactHelper';
import Button from './Button';

export interface CaseStudy {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  categoryAr: string;
  gradient: string;
  challenge: string;
  challengeAr: string;
  solution: string;
  solutionAr: string;
  results: {
    icon: React.ElementType;
    value: string;
    label: string;
    labelAr: string;
    color: string;
  }[];
  deliverables: string[];
  deliverablesAr: string[];
  timeline: string;
  industry: string;
  industryAr: string;
  logo?: string;
  isConcept?: boolean;
}

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ study, onClose }) => {
  const { lang } = useApp();

  useEffect(() => {
    if (!study) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [study, onClose]);

  if (!study) return null;

  const isAr = lang === 'ar';
  // Ensure flat solid brand colour (never linear-gradient)
  const bannerBg = study.gradient && !study.gradient.includes('gradient') ? study.gradient : '#FF8FB1';

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[9999] bg-[#1E1E1E]/75 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? study.nameAr : study.name}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <div className="bg-[#FAF4EC] dark:bg-[#1E1E1E] border border-[#1E1E1E]/15 dark:border-[#FAF4EC]/15 rounded-3xl w-full max-w-[740px] max-h-[90vh] overflow-y-auto relative shadow-2xl">
        {/* Flat solid colour header banner with charcoal text */}
        <div
          className="p-7 sm:p-9 relative text-[#1E1E1E]"
          style={{ backgroundColor: bannerBg }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className={`absolute top-4 ${
              isAr ? 'left-4' : 'right-4'
            } w-9 h-9 rounded-full bg-[#1E1E1E] text-[#FAF4EC] flex items-center justify-center cursor-pointer`}
          >
            <X size={16} />
          </button>

          <span className="inline-block bg-[#1E1E1E] text-[#FAF4EC] font-label text-[11px] px-3.5 py-1.5 rounded-full mb-4">
            {study.isConcept !== false
              ? isAr
                ? `CONCEPT · ${study.industryAr}`
                : `CONCEPT · ${study.industry}`
              : isAr
              ? study.industryAr
              : study.industry}
          </span>

          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#1E1E1E] mb-1.5">
            {isAr ? study.nameAr : study.name}
          </h2>
          <p className="text-sm font-medium text-[#1E1E1E]">{isAr ? study.categoryAr : study.category}</p>

          <div className="mt-4 inline-flex items-center gap-2 bg-[#FAF4EC] text-[#1E1E1E] rounded-full px-3.5 py-1 text-xs font-medium">
            <BarChart3 size={12} />
            <span>{study.timeline}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-7 sm:p-9 space-y-6">
          {/* Concept Breakdown / Key Results */}
          {study.results.length > 0 && (
            <div>
              <p className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-3.5">
                {study.isConcept !== false
                  ? isAr
                    ? 'مكونات النموذج الإبداعي'
                    : 'CONCEPT BREAKDOWN'
                  : isAr
                  ? 'النتائج المحققة'
                  : 'KEY RESULTS'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {study.results.map((r, i) => {
                  const Icon = r.icon;
                  return (
                    <div
                      key={i}
                      className="rounded-2xl p-4 text-center bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15"
                    >
                      <div className="mb-2 flex justify-center">
                        <Icon size={18} className="text-[#1E1E1E] dark:text-[#A78BFA]" />
                      </div>
                      <p className="font-heading text-xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC]">
                        {r.value}
                      </p>
                      <p className="text-xs font-medium text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 mt-1 leading-snug">
                        {isAr ? r.labelAr : r.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Challenge */}
          <div>
            <p className="font-label text-[#1E1E1E] dark:text-[#FF8A3D] mb-2">
              {isAr ? 'التحدي' : 'THE CHALLENGE'}
            </p>
            <p className="text-[15px] leading-[25px] text-[#1E1E1E]/90 dark:text-[#FAF4EC]/90">
              {isAr ? study.challengeAr : study.challenge}
            </p>
          </div>

          {/* Solution */}
          <div>
            <p className="font-label text-[#1E1E1E] dark:text-[#7ED6B7] mb-2">
              {isAr ? 'الفكرة والحل' : 'THE IDEA & APPROACH'}
            </p>
            <p className="text-[15px] leading-[25px] text-[#1E1E1E]/90 dark:text-[#FAF4EC]/90">
              {isAr ? study.solutionAr : study.solution}
            </p>
          </div>

          {/* Deliverables */}
          <div>
            <p className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-3">
              {isAr ? 'ما صممناه' : 'WHAT WE MADE'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(isAr ? study.deliverablesAr : study.deliverables).map((d, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-[#1E1E1E] dark:text-[#FAF4EC]">
                  <CheckCircle2 size={15} className="text-[#1E1E1E] dark:text-[#7ED6B7] flex-shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Pill */}
          <div className="pt-2">
            <Button
              href="#contact"
              variant="primary"
              size="lg"
              className="w-full"
              onClick={(e) => {
                e.preventDefault();
                onClose();
                setTimeout(() => {
                  if (study.isConcept !== false) {
                    goToFreeAuditForm();
                  } else {
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 150);
              }}
            >
              {study.isConcept !== false
                ? isAr
                  ? 'اطلب تدقيقاً مجانياً لعلامتك ←'
                  : 'Get a Free Audit for Your Brand →'
                : isAr
                ? 'احصل على خطة نمو لمشروعك ←'
                : 'Get a Growth Plan for Your Brand →'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
