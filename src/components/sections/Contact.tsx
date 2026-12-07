import React, { useState, useEffect } from 'react';
import {
  CheckCircle,
  Mail,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Code,
  Megaphone,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { leadsService } from '../../services/leadsService';
import emailjs from '@emailjs/browser';
import { FREE_AUDIT_EVENT, FREE_AUDIT_STORAGE_KEY } from '../../utils/contactHelper';

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  pageLink: string;
  services: string[];
  budget: string;
  projectDetails: string;
  preferredDate: string;
  preferredTime: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  pageLink?: string;
  service?: string;
  budget?: string;
  projectDetails?: string;
}

const initialForm: FormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  pageLink: '',
  services: [],
  budget: '',
  projectDetails: '',
  preferredDate: '',
  preferredTime: '',
};

const isValidUrlOrHandle = (value: string): boolean => {
  const trimmed = value.trim();
  if (!trimmed) return false;
  // Accepts @handle (e.g. @the_socialclub.3)
  if (/^@[a-zA-Z0-9._-]{1,60}$/.test(trimmed)) return true;
  // Accepts full URLs or domain paths (e.g. https://..., instagram.com/brand, brand.com)
  if (/^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/i.test(trimmed)) return true;
  return false;
};

const Contact: React.FC = () => {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].contact;

  const isFreeAudit = form.services.length === 1 && form.services[0] === 'free-audit';

  // Pre-select Free Audit when triggered by any "Get a Free Audit" CTA (same page or cross-page)
  useEffect(() => {
    const selectFreeAudit = () => {
      setSubmitted(false);
      setErrors({});
      setForm((prev) => ({ ...prev, services: ['free-audit'] }));
      setStep(1);
    };

    if (typeof window !== 'undefined' && sessionStorage.getItem(FREE_AUDIT_STORAGE_KEY) === '1') {
      sessionStorage.removeItem(FREE_AUDIT_STORAGE_KEY);
      selectFreeAudit();
    }

    window.addEventListener(FREE_AUDIT_EVENT, selectFreeAudit);
    return () => window.removeEventListener(FREE_AUDIT_EVENT, selectFreeAudit);
  }, []);

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('socialtheclub.3@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
    window.location.href = 'mailto:socialtheclub.3@gmail.com';
  };

  const serviceOptions = [
    {
      id: 'free-audit',
      icon: Sparkles,
      label: isAr ? 'تدقيق مجاني لصفحتي' : 'Free Audit of my page',
      badge: isAr ? 'مجاناً · خلال 48 ساعة' : 'Free · 48h delivery',
    },
    {
      id: 'digital-marketing',
      icon: Megaphone,
      label: isAr ? 'التسويق الرقمي والسوشيال ميديا' : 'Digital Marketing & Social Media',
    },
    {
      id: 'web-development',
      icon: Code,
      label: isAr ? 'تصميم وتطوير المواقع' : 'Web Design & Development',
    },
    {
      id: 'lead-generation',
      icon: TrendingUp,
      label: isAr ? 'توليد العملاء (Lead Generation)' : 'Lead Generation & SEO',
    },
    {
      id: 'branding',
      icon: Briefcase,
      label: isAr ? 'بناء الهوية والعلامة التجارية' : 'Branding & Identity',
    },
  ];

  const budgetOptions = [
    {
      id: 'under-10k',
      label: isAr ? 'أقل من 10,000 ج.م' : 'Under EGP 10,000',
    },
    {
      id: '10k-25k',
      label: isAr ? '10,000 – 25,000 ج.م' : 'EGP 10,000–25,000',
    },
    {
      id: '25k-50k',
      label: isAr ? '25,000 – 50,000 ج.م' : 'EGP 25,000–50,000',
    },
    {
      id: 'over-50k',
      label: isAr ? 'أكثر من 50,000 ج.م' : 'Over EGP 50,000',
    },
  ];

  const validateStep = (currentStep: number): boolean => {
    const errs: FormErrors = {};

    if (currentStep === 1) {
      if (form.services.length === 0) {
        errs.service = isAr ? 'يرجى اختيار خدمة واحدة على الأقل' : 'Please select at least one option';
      }
    } else if (currentStep === 2) {
      if (!form.budget) {
        errs.budget = isAr ? 'يرجى تحديد الميزانية' : 'Please select a budget range';
      }
    } else if (currentStep === 3) {
      if (!form.projectDetails.trim()) {
        errs.projectDetails = isAr ? 'يرجى كتابة تفاصيل مشروعك' : 'Please tell us about your project';
      }
    } else if (currentStep === 4) {
      if (!form.name.trim()) {
        errs.name = isAr ? 'يرجى إدخال الاسم' : 'Name is required';
      }

      if (isFreeAudit) {
        if (!form.phone.trim()) {
          errs.phone = isAr ? 'يرجى إدخال رقم الواتساب' : 'WhatsApp number is required';
        }
        if (!form.pageLink.trim()) {
          errs.pageLink = isAr
            ? 'يرجى إدخال رابط إنستغرام أو الموقع الإلكتروني'
            : 'Instagram or website link is required';
        } else if (!isValidUrlOrHandle(form.pageLink)) {
          errs.pageLink = isAr
            ? 'أدخل رابطاً صحيحاً أو حساب إنستغرام مثل @yourbrand'
            : 'Enter a valid URL or handle (e.g. @yourbrand or website.com)';
        }
      } else {
        if (!form.email.trim()) {
          errs.email = isAr ? 'يرجى إدخال البريد الإلكتروني' : 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
          errs.email = isAr ? 'صيغة البريد غير صحيحة' : 'Enter a valid email';
        }
        if (form.pageLink.trim() && !isValidUrlOrHandle(form.pageLink)) {
          errs.pageLink = isAr
            ? 'أدخل رابطاً صحيحاً أو حساب إنستغرام مثل @yourbrand'
            : 'Enter a valid URL or handle (e.g. @yourbrand or website.com)';
        }
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    if (step === 1 && isFreeAudit) {
      setStep(4);
      return;
    }
    setStep((s) => s + 1);
  };

  const handlePrev = () => {
    setErrors({});
    if (step === 4 && isFreeAudit) {
      setStep(1);
      return;
    }
    setStep((s) => s - 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleServiceToggle = (id: string) => {
    setForm((prev) => {
      if (id === 'free-audit') {
        const alreadySelected = prev.services.includes('free-audit');
        return { ...prev, services: alreadySelected ? [] : ['free-audit'] };
      }

      // Selecting any regular service removes 'free-audit' and allows multi-select among regular services
      const withoutAudit = prev.services.filter((s) => s !== 'free-audit');
      const updated = withoutAudit.includes(id)
        ? withoutAudit.filter((s) => s !== id)
        : [...withoutAudit, id];
      return { ...prev, services: updated };
    });
    setErrors((prev) => ({ ...prev, service: undefined }));
  };

  const handleOptionSelect = (field: 'budget', value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;
    setLoading(true);

    try {
      const selectedServicesText = form.services
        .map((id) => serviceOptions.find((o) => o.id === id)?.label)
        .filter(Boolean)
        .join(' + ');

      const selectedBudgetLabel = isFreeAudit
        ? 'Free Audit'
        : budgetOptions.find((o) => o.id === form.budget)?.label || form.budget;

      const composedDetails = isFreeAudit
        ? `Free Audit Request\nInstagram / Website: ${form.pageLink.trim()}`
        : `${form.projectDetails.trim()}${
            form.pageLink.trim() ? `\n\nInstagram / Website: ${form.pageLink.trim()}` : ''
          }`;

      leadsService.saveLead({
        name: form.name.trim(),
        company: form.company.trim(),
        email: isFreeAudit ? 'Free Audit (WhatsApp)' : form.email.trim(),
        phone: form.phone.trim(),
        pageLink: form.pageLink.trim(),
        service: selectedServicesText,
        budget: selectedBudgetLabel,
        projectDetails: composedDetails,
        preferredDate: isFreeAudit ? '' : form.preferredDate,
        preferredTime: isFreeAudit ? '' : form.preferredTime,
      });

      try {
        await emailjs.send(
          'service_ecxzgc5',
          'template_t1a7wpo',
          {
            from_name: form.name.trim(),
            from_email: isFreeAudit ? 'free-audit@whatsapp' : form.email.trim(),
            service: selectedServicesText,
            budget: selectedBudgetLabel,
            message: isFreeAudit
              ? `Free Audit Request\nWhatsApp: ${form.phone.trim()}\nInstagram / Website: ${form.pageLink.trim()}`
              : `${form.projectDetails.trim()}\n\nInstagram / Website: ${form.pageLink.trim() || 'Not provided'}\nPreferred Call Date: ${form.preferredDate}\nPreferred Call Time: ${form.preferredTime}`,
            company: form.company.trim(),
            phone: form.phone.trim(),
          },
          'qYdDNevz3Bcanc4g8'
        );
      } catch (err) {
        console.warn('EmailJS service warning (lead saved locally):', err);
      }

      setSubmitted(true);
      setForm(initialForm);
      setStep(1);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert(
        isAr
          ? 'حدث خطأ، يرجى المحاولة لاحقاً أو مراسلتنا مباشرة عبر الواتساب'
          : 'An error occurred, please try again or contact us via WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputBase =
    'w-full px-4 py-3.5 rounded-xl bg-[#F8F4EE] dark:bg-[#121212] border text-sm text-[#1E1E1E] dark:text-white placeholder:text-[#1E1E1E]/40 dark:placeholder:text-white/40 focus:outline-none focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 transition-all duration-200';
  const inputNormal = 'border-transparent dark:border-white/5';
  const inputError = 'border-[#FF8FB1] ring-2 ring-[#FF8FB1]/15';
  const fieldClass = (field: keyof FormErrors) =>
    `${inputBase} ${errors[field] ? inputError : inputNormal}`;

  const formVariants = {
    hidden: { opacity: 0, x: isAr ? -30 : 30 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: isAr ? 30 : -30 },
  };

  const visibleSteps = isFreeAudit
    ? [
        { num: 1, displayNum: 1, label: isAr ? 'الخدمة' : 'Service' },
        { num: 4, displayNum: 2, label: isAr ? 'بياناتك' : 'Your Details' },
      ]
    : [
        { num: 1, displayNum: 1, label: isAr ? 'الخدمات' : 'Services' },
        { num: 2, displayNum: 2, label: isAr ? 'الميزانية' : 'Budget' },
        { num: 3, displayNum: 3, label: isAr ? 'المشروع' : 'Goals' },
        { num: 4, displayNum: 4, label: isAr ? 'بياناتك' : 'Contact' },
      ];

  const progressPercent = isFreeAudit
    ? step === 4
      ? 100
      : 50
    : (step / 4) * 100;

  return (
    <section
      id="contact"
      className="section-padding bg-[#FBF6EF] dark:bg-[#121212] overflow-hidden transition-colors duration-300"
      aria-label="Contact and project inquiry"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left: Info column */}
          <AnimatedSection direction="left" className="lg:col-span-2 flex flex-col gap-8">
            <SectionHeading eyebrow={t.badge} title={t.title} align="left" />
            <p className="text-[#1E1E1E]/70 dark:text-white/70 text-sm leading-relaxed max-w-sm">
              {t.desc}
            </p>

            <div className="flex flex-col gap-5 mt-4">
              <a
                href="mailto:socialtheclub.3@gmail.com"
                onClick={handleEmailClick}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#A78BFA]/15 flex items-center justify-center group-hover:bg-[#A78BFA] transition-colors duration-300">
                  <Mail size={18} className="text-[#A78BFA] group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 font-bold mb-1 flex items-center gap-2">
                    {isAr ? 'البريد الإلكتروني' : 'Email'}
                    {copiedEmail && (
                      <span className="text-[10px] text-[#A78BFA] font-black bg-[#A78BFA]/10 px-2 py-0.5 rounded-full">
                        {isAr ? 'تم النسخ!' : 'Copied!'}
                      </span>
                    )}
                  </p>
                  <p className="text-base font-black text-[#1E1E1E] dark:text-white group-hover:text-[#A78BFA] transition-colors">
                    socialtheclub.3@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/201043971900"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#7ED6B7]/15 flex items-center justify-center group-hover:bg-[#7ED6B7] transition-colors duration-300">
                  <MessageCircle size={18} className="text-[#7ED6B7] group-hover:text-[#1E1E1E] transition-colors duration-300" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 font-bold mb-1">
                    {isAr ? 'واتساب مباشر' : 'Direct WhatsApp'}
                  </p>
                  <p className="text-base font-black text-[#1E1E1E] dark:text-white group-hover:text-[#7ED6B7] transition-colors">
                    +20 10 4397 1900
                  </p>
                </div>
              </a>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#1E1E1E] to-[#282828] border border-white/10 hidden lg:block mt-auto shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#A78BFA]/20 blur-[50px] rounded-full pointer-events-none" />
              <p className="text-[10px] font-black uppercase tracking-widest text-[#A78BFA] mb-3 flex items-center gap-2">
                <CheckCircle size={14} />
                {isAr ? 'الرد خلال 24 ساعة' : '24-Hour Reply'}
              </p>
              <p className="text-xs text-white/80 leading-relaxed font-medium">
                {t.responseGuarantee}
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Multi-Step Form */}
          <AnimatedSection delay={100} className="lg:col-span-3">
            <div className="bg-white dark:bg-[#1C1C1C] rounded-3xl p-5 sm:p-10 border border-[#1E1E1E]/8 dark:border-white/10 shadow-xl relative min-h-[400px] flex flex-col">
              {submitted ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 rounded-full bg-[#7ED6B7]/20 flex items-center justify-center text-[#7ED6B7] mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-3xl font-black text-[#1E1E1E] dark:text-white mb-3">
                    {isAr ? 'استلمنا طلبك بنجاح! 🚀' : 'Request Received! 🚀'}
                  </h3>
                  <p className="text-base text-[#1E1E1E]/60 dark:text-white/60 max-w-sm leading-relaxed mb-8">
                    {isAr
                      ? 'فريقنا بيدرس تفاصيل صفحتك ومشروعك دلوقتي وهنرد عليك خلال 24 ساعة.'
                      : "Our team is reviewing your details now. We'll get back to you within 24 hours."}
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="ghost" size="md">
                    {isAr ? 'إرسال طلب تاني' : 'Submit Another'}
                  </Button>
                </div>
              ) : (
                <>
                  {/* Progress Bar & Step Badges */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between gap-1 mb-4">
                      {visibleSteps.map((s) => (
                        <div
                          key={s.num}
                          onClick={() => {
                            if (s.num < step) setStep(s.num);
                          }}
                          className={`flex items-center gap-1.5 text-xs font-bold py-1 px-2.5 rounded-full transition-all ${
                            step === s.num
                              ? 'bg-[#A78BFA] text-[#1E1E1E]'
                              : step > s.num
                              ? 'bg-[#7ED6B7]/20 text-[#7ED6B7] cursor-pointer'
                              : 'text-[#1E1E1E]/40 dark:text-white/40'
                          }`}
                        >
                          <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black border border-current">
                            {step > s.num ? '✓' : s.displayNum}
                          </span>
                          <span className="hidden sm:inline text-[11px]">{s.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="w-full h-1.5 bg-[#F8F4EE] dark:bg-[#2A2A2A] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#A78BFA] to-[#7ED6B7]"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col relative">
                    <AnimatePresence mode="wait">
                      {/* STEP 1: SERVICE */}
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="text-2xl font-black text-[#1E1E1E] dark:text-white mb-6">
                            {isAr ? 'إيه الخدمة اللي بتدور عليها؟ 👀' : 'What are you looking for? 👀'}
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                            {serviceOptions.map((opt) => {
                              const selected = form.services.includes(opt.id);
                              const isAuditOption = opt.id === 'free-audit';
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleServiceToggle(opt.id)}
                                  className={`p-4 rounded-2xl border-2 text-start transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                                    isAuditOption ? 'sm:col-span-2' : ''
                                  } ${
                                    selected
                                      ? 'border-[#A78BFA] bg-[#A78BFA]/10 shadow-md scale-[1.01]'
                                      : isAuditOption
                                      ? 'border-[#A78BFA]/35 bg-[#A78BFA]/5 hover:border-[#A78BFA] hover:bg-[#A78BFA]/10'
                                      : 'border-[#1E1E1E]/5 dark:border-white/5 bg-[#F8F4EE]/50 dark:bg-[#121212]/50 hover:border-[#A78BFA]/40 hover:bg-[#A78BFA]/5'
                                  }`}
                                >
                                  <div className="flex items-center gap-4">
                                    <div
                                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                        selected
                                          ? 'bg-[#A78BFA] text-white'
                                          : 'bg-white dark:bg-[#1C1C1C] text-[#1E1E1E] dark:text-white'
                                      }`}
                                    >
                                      <opt.icon size={18} />
                                    </div>
                                    <div>
                                      <span className="font-bold text-sm text-[#1E1E1E] dark:text-white leading-tight block">
                                        {opt.label}
                                      </span>
                                      {opt.badge && (
                                        <span className="text-[11px] font-bold text-[#A78BFA] mt-0.5 block">
                                          {opt.badge}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div
                                    className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 ${
                                      selected
                                        ? 'border-[#A78BFA] bg-[#A78BFA]'
                                        : 'border-[#1E1E1E]/20 dark:border-white/20'
                                    }`}
                                  >
                                    {selected && <CheckCircle size={12} className="text-white" />}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          {errors.service && (
                            <p className="text-xs font-bold text-[#FF8FB1] mt-2 animate-pulse">
                              {errors.service}
                            </p>
                          )}
                        </motion.div>
                      )}

                      {/* STEP 2: BUDGET (skipped for Free Audit) */}
                      {step === 2 && !isFreeAudit && (
                        <motion.div
                          key="step2"
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="text-2xl font-black text-[#1E1E1E] dark:text-white mb-6">
                            {isAr
                              ? 'إيه ميزانيتك الشهرية التقريبية؟ 💰'
                              : 'What is your estimated monthly budget? 💰'}
                          </h3>
                          <div className="flex flex-col gap-3 mb-4">
                            {budgetOptions.map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => handleOptionSelect('budget', opt.id)}
                                className={`p-4 rounded-2xl border-2 text-start transition-all duration-200 flex items-center justify-between cursor-pointer ${
                                  form.budget === opt.id
                                    ? 'border-[#FF8A3D] bg-[#FF8A3D]/10 shadow-md scale-[1.01]'
                                    : 'border-[#1E1E1E]/5 dark:border-white/5 bg-[#F8F4EE]/50 dark:bg-[#121212]/50 hover:border-[#FF8A3D]/40 hover:bg-[#FF8A3D]/5'
                                }`}
                              >
                                <span className="font-black text-base sm:text-lg text-[#1E1E1E] dark:text-white">
                                  {opt.label}
                                </span>
                                <div
                                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                    form.budget === opt.id
                                      ? 'border-[#FF8A3D] bg-[#FF8A3D]'
                                      : 'border-[#1E1E1E]/20 dark:border-white/20'
                                  }`}
                                >
                                  {form.budget === opt.id && <CheckCircle size={14} className="text-white" />}
                                </div>
                              </button>
                            ))}
                          </div>
                          {errors.budget && (
                            <p className="text-xs font-bold text-[#FF8FB1] mt-2 animate-pulse">
                              {errors.budget}
                            </p>
                          )}
                        </motion.div>
                      )}

                      {/* STEP 3: GOALS / DETAILS (skipped for Free Audit) */}
                      {step === 3 && !isFreeAudit && (
                        <motion.div
                          key="step3"
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="text-2xl font-black text-[#1E1E1E] dark:text-white mb-6">
                            {isAr ? 'احكيلنا شوية عن مشروعك 📝' : 'Tell us a bit about your project 📝'}
                          </h3>
                          <div className="mb-5">
                            <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                              {isAr ? 'تفاصيل المشروع وأهدافك' : 'Project Details & Goals'}{' '}
                              <span className="text-[#FF8FB1]">*</span>
                            </label>
                            <textarea
                              id="contact-message"
                              name="projectDetails"
                              rows={5}
                              value={form.projectDetails}
                              onChange={handleChange}
                              placeholder={
                                isAr
                                  ? 'إحنا براند X وعايزين نوصل لـ Y عن طريق...'
                                  : 'We are brand X looking to achieve Y...'
                              }
                              className={fieldClass('projectDetails')}
                            />
                            {errors.projectDetails && (
                              <p className="text-xs font-bold text-[#FF8FB1] mt-2">
                                {errors.projectDetails}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
                            <div className="min-w-0 w-full">
                              <label className="block text-[10px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                {isAr ? 'اليوم المفضل للمكالمة' : 'Preferred Date'}{' '}
                                <span className="text-[9px] font-normal opacity-70">
                                  ({isAr ? 'اختياري' : 'Optional'})
                                </span>
                              </label>
                              <input
                                type="date"
                                name="preferredDate"
                                value={form.preferredDate}
                                onChange={handleChange}
                                className={`${inputBase} ${inputNormal} appearance-none min-w-0 block w-full`}
                              />
                            </div>
                            <div className="min-w-0 w-full">
                              <label className="block text-[10px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                {isAr ? 'الوقت المفضل' : 'Preferred Time'}{' '}
                                <span className="text-[9px] font-normal opacity-70">
                                  ({isAr ? 'اختياري' : 'Optional'})
                                </span>
                              </label>
                              <input
                                type="time"
                                name="preferredTime"
                                value={form.preferredTime}
                                onChange={handleChange}
                                className={`${inputBase} ${inputNormal} appearance-none min-w-0 block w-full`}
                              />
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* STEP 4: FINAL CONTACT STEP (Short version for Free Audit, Full version for other services) */}
                      {step === 4 && (
                        <motion.div
                          key={isFreeAudit ? 'step4-audit' : 'step4-full'}
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.3 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="text-2xl font-black text-[#1E1E1E] dark:text-white mb-2">
                            {isFreeAudit
                              ? isAr
                                ? 'نبعتلك التدقيق المجاني فين؟ ✨'
                                : 'Where should we send your free audit? ✨'
                              : isAr
                              ? 'ممتاز! هنبعتلك الخطة فين؟ 📬'
                              : 'Awesome! Where should we send it? 📬'}
                          </h3>
                          {isFreeAudit && (
                            <p className="text-xs sm:text-sm text-[#1E1E1E]/60 dark:text-white/60 mb-6">
                              {isAr
                                ? 'ابعتلنا رابط صفحتك وهنرجعلك بـ 3 خطوات سريعة وعملية خلال 48 ساعة.'
                                : "Share your page and we'll send 3 quick wins within 48 hours."}
                            </p>
                          )}

                          {isFreeAudit ? (
                            <div className="space-y-4 mb-4">
                              <div>
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'الاسم' : 'Name'} <span className="text-[#FF8FB1]">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="name"
                                  value={form.name}
                                  onChange={handleChange}
                                  placeholder={isAr ? 'مثال: نور حسن' : 'e.g. Nour Hassan'}
                                  className={fieldClass('name')}
                                />
                                {errors.name && (
                                  <p className="text-xs font-bold text-[#FF8FB1] mt-1">{errors.name}</p>
                                )}
                              </div>

                              <div>
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'رقم الواتساب' : 'WhatsApp Number'}{' '}
                                  <span className="text-[#FF8FB1]">*</span>
                                </label>
                                <input
                                  type="tel"
                                  name="phone"
                                  value={form.phone}
                                  onChange={handleChange}
                                  placeholder="+20 1..."
                                  className={fieldClass('phone')}
                                />
                                {errors.phone && (
                                  <p className="text-xs font-bold text-[#FF8FB1] mt-1">{errors.phone}</p>
                                )}
                              </div>

                              <div>
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'رابط إنستغرام أو الموقع الإلكتروني' : 'Instagram or Website Link'}{' '}
                                  <span className="text-[#FF8FB1]">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="pageLink"
                                  value={form.pageLink}
                                  onChange={handleChange}
                                  placeholder={
                                    isAr
                                      ? '@yourbrand أو https://yourbrand.com'
                                      : '@yourbrand or https://yourbrand.com'
                                  }
                                  dir="ltr"
                                  className={fieldClass('pageLink')}
                                />
                                {errors.pageLink && (
                                  <p className="text-xs font-bold text-[#FF8FB1] mt-1">
                                    {errors.pageLink}
                                  </p>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 mt-4">
                              <div>
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'اسمك الكريم' : 'Your Name'}{' '}
                                  <span className="text-[#FF8FB1]">*</span>
                                </label>
                                <input
                                  type="text"
                                  name="name"
                                  value={form.name}
                                  onChange={handleChange}
                                  placeholder={isAr ? 'مثال: نور حسن' : 'e.g. Nour Hassan'}
                                  className={fieldClass('name')}
                                />
                                {errors.name && (
                                  <p className="text-xs font-bold text-[#FF8FB1] mt-1">{errors.name}</p>
                                )}
                              </div>
                              <div>
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'اسم الشركة / العلامة' : 'Brand / Company Name'}
                                </label>
                                <input
                                  type="text"
                                  name="company"
                                  value={form.company}
                                  onChange={handleChange}
                                  placeholder={isAr ? 'اسم مشروعك' : 'Your brand name'}
                                  className={`${inputBase} ${inputNormal}`}
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'البريد الإلكتروني' : 'Email Address'}{' '}
                                  <span className="text-[#FF8FB1]">*</span>
                                </label>
                                <input
                                  type="email"
                                  name="email"
                                  value={form.email}
                                  onChange={handleChange}
                                  placeholder="you@brand.com"
                                  className={fieldClass('email')}
                                />
                                {errors.email && (
                                  <p className="text-xs font-bold text-[#FF8FB1] mt-1">{errors.email}</p>
                                )}
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'رقم الموبايل / واتساب' : 'Phone / WhatsApp'}
                                </label>
                                <input
                                  type="tel"
                                  name="phone"
                                  value={form.phone}
                                  onChange={handleChange}
                                  placeholder="+20 1..."
                                  className={`${inputBase} ${inputNormal}`}
                                />
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block text-[11px] font-black uppercase tracking-wider text-[#1E1E1E]/50 dark:text-white/50 mb-2">
                                  {isAr ? 'رابط إنستغرام أو الموقع الإلكتروني' : 'Instagram or Website Link'}
                                </label>
                                <input
                                  type="text"
                                  name="pageLink"
                                  value={form.pageLink}
                                  onChange={handleChange}
                                  placeholder={
                                    isAr
                                      ? '@yourbrand أو https://yourbrand.com'
                                      : '@yourbrand or https://yourbrand.com'
                                  }
                                  dir="ltr"
                                  className={fieldClass('pageLink')}
                                />
                                {errors.pageLink && (
                                  <p className="text-xs font-bold text-[#FF8FB1] mt-1">
                                    {errors.pageLink}
                                  </p>
                                )}
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>

                  {/* Navigation Buttons */}
                  <div className="mt-8 pt-6 border-t border-[#1E1E1E]/5 dark:border-white/5 flex items-center justify-between sticky bottom-0 bg-white dark:bg-[#1C1C1C] z-10">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-5 py-2.5 rounded-xl text-sm font-bold text-[#1E1E1E]/60 dark:text-white/60 hover:text-[#1E1E1E] dark:hover:text-white hover:bg-[#F8F4EE] dark:hover:bg-[#2A2A2A] transition-all flex items-center gap-2 cursor-pointer"
                      >
                        <ArrowLeft size={16} className={isAr ? 'rotate-180' : ''} />
                        {isAr ? 'السابق' : 'Back'}
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 4 ? (
                      <Button
                        type="button"
                        onClick={handleNext}
                        variant="primary"
                        size="lg"
                        className="flex items-center gap-2"
                      >
                        {isAr ? 'التالي' : 'Next Step'}
                        <ArrowRight size={16} className={isAr ? 'rotate-180' : ''} />
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        onClick={handleSubmit}
                        variant="primary"
                        size="lg"
                        disabled={loading}
                        className="flex items-center gap-2 bg-gradient-to-r from-[#A78BFA] to-[#FF8FB1] hover:scale-105 transition-transform shadow-lg shadow-[#A78BFA]/30 border-none"
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                            {isAr ? 'جاري الإرسال...' : 'Sending...'}
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            {isFreeAudit
                              ? isAr
                                ? 'احصل على تدقيقي المجاني ←'
                                : 'Get My Free Audit →'
                              : isAr
                              ? 'إرسال طلب العمل 🚀'
                              : 'Submit Project 🚀'}
                          </span>
                        )}
                      </Button>
                    )}
                  </div>
                </>
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
