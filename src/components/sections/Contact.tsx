import React, { useState, useEffect } from 'react';
import {
  CheckCircle,
  Mail,
  MessageCircle,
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
  if (/^@[a-zA-Z0-9._-]{1,60}$/.test(trimmed)) return true;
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
      label: isAr ? 'Digital Marketing و Social Media' : 'Digital Marketing & Social Media',
    },
    {
      id: 'web-development',
      icon: Code,
      label: isAr ? 'Web Development و Landing Pages' : 'Web Design & Development',
    },
    {
      id: 'lead-generation',
      icon: TrendingUp,
      label: isAr ? 'Lead Generation و SEO' : 'Lead Generation & SEO',
    },
    {
      id: 'branding',
      icon: Briefcase,
      label: isAr ? 'بناء الهوية والعلامة التجارية' : 'Branding & Identity',
    },
  ];

  const budgetOptions = [
    { id: 'under-10k', label: isAr ? 'أقل من 10,000 ج.م' : 'Under EGP 10,000' },
    { id: '10k-25k', label: isAr ? '10,000 – 25,000 ج.م' : 'EGP 10,000–25,000' },
    { id: '25k-50k', label: isAr ? '25,000 – 50,000 ج.م' : 'EGP 25,000–50,000' },
    { id: 'over-50k', label: isAr ? 'أكثر من 50,000 ج.م' : 'Over EGP 50,000' },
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
            ? 'يرجى إدخال رابط Instagram أو الموقع الإلكتروني'
            : 'Instagram or website link is required';
        } else if (!isValidUrlOrHandle(form.pageLink)) {
          errs.pageLink = isAr
            ? 'أدخل رابطاً صحيحاً أو حساب Instagram مثل @yourbrand'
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
            ? 'أدخل رابطاً صحيحاً أو حساب Instagram مثل @yourbrand'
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
    'w-full px-4 py-3.5 rounded-2xl bg-[#FAF4EC] dark:bg-[#1E1E1E] border-[1.5px] text-[15px] text-[#1E1E1E] dark:text-[#FAF4EC] placeholder:text-[#1E1E1E]/55 dark:placeholder:text-[#FAF4EC]/55 focus:outline-none focus:border-[#A78BFA] transition-colors duration-200';
  const inputNormal = 'border-[#1E1E1E]/15 dark:border-[#FAF4EC]/20';
  const inputError = 'border-[#FF8A3D]';
  const fieldClass = (field: keyof FormErrors) =>
    `${inputBase} ${errors[field] ? inputError : inputNormal}`;

  const formVariants = {
    hidden: { opacity: 0, x: isAr ? -20 : 20 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: isAr ? 20 : -20 },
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

  const progressPercent = isFreeAudit ? (step === 4 ? 100 : 50) : (step / 4) * 100;

  return (
    <section
      id="contact"
      className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="Contact and project inquiry"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Left: Info column */}
          <AnimatedSection direction="left" className="lg:col-span-2 flex flex-col gap-7">
            <SectionHeading eyebrow={t.badge} title={t.title} align="left" />
            <p className="text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 text-[16px] leading-[26px] max-w-sm">
              {t.desc}
            </p>

            <div className="flex flex-col gap-5 mt-2">
              <a
                href="mailto:socialtheclub.3@gmail.com"
                onClick={handleEmailClick}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-[#A78BFA] text-[#1E1E1E] flex items-center justify-center flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="font-label text-[11px] text-[#1E1E1E] dark:text-[#A78BFA] mb-1 flex items-center gap-2">
                    {isAr ? 'البريد الإلكتروني' : 'EMAIL'}
                    {copiedEmail && (
                      <span className="text-[10px] bg-[#A78BFA] text-[#1E1E1E] px-2 py-0.5 rounded-full">
                        {isAr ? 'تم النسخ' : 'Copied'}
                      </span>
                    )}
                  </p>
                  <p className="text-base font-semibold text-[#1E1E1E] dark:text-[#FAF4EC] group-hover:underline">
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
                <div className="w-12 h-12 rounded-full bg-[#7ED6B7] text-[#1E1E1E] flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <p className="font-label text-[11px] text-[#1E1E1E] dark:text-[#7ED6B7] mb-1">
                    {isAr ? 'واتساب مباشر' : 'DIRECT WHATSAPP'}
                  </p>
                  <p className="text-base font-semibold text-[#1E1E1E] dark:text-[#FAF4EC] group-hover:underline" dir="ltr">
                    +20 10 4397 1900
                  </p>
                </div>
              </a>
            </div>

            <div className="p-6 rounded-3xl bg-[#1E1E1E] text-[#FAF4EC] border border-[#FAF4EC]/15 hidden lg:block mt-auto">
              <p className="font-label text-[#A78BFA] mb-2.5 flex items-center gap-2">
                <CheckCircle size={14} />
                <span>{isAr ? 'الرد خلال 24 ساعة' : '24-HOUR REPLY'}</span>
              </p>
              <p className="text-sm text-[#FAF4EC]/90 leading-relaxed">
                {t.responseGuarantee}
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Multi-Step Form */}
          <AnimatedSection delay={80} className="lg:col-span-3">
            <div className="bg-[#FBE3E0] dark:bg-[#1E1E1E] rounded-3xl p-6 sm:p-10 border-[1.5px] border-[#1E1E1E]/12 dark:border-[#FAF4EC]/15 relative min-h-[400px] flex flex-col">
              {submitted ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#7ED6B7] text-[#1E1E1E] flex items-center justify-center mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-3">
                    {isAr ? 'استلمنا طلبك بنجاح' : 'Request Received'}
                  </h3>
                  <p className="text-[16px] leading-[26px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 max-w-sm mb-8">
                    {isAr
                      ? 'فريقنا بيدرس تفاصيل صفحتك ومشروعك الآن وسنرد عليك خلال 24 ساعة.'
                      : "Our team is reviewing your details now. We'll get back to you within 24 hours."}
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" size="md">
                    {isAr ? 'إرسال طلب آخر' : 'Submit Another'}
                  </Button>
                </div>
              ) : (
                <>
                  {/* Progress Bar & Step Badges */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      {visibleSteps.map((s) => (
                        <div
                          key={s.num}
                          onClick={() => {
                            if (s.num < step) setStep(s.num);
                          }}
                          className={`flex items-center gap-1.5 text-xs font-medium py-1.5 px-3 rounded-full transition-colors ${
                            step === s.num
                              ? 'bg-[#1E1E1E] text-[#FAF4EC] dark:bg-[#A78BFA] dark:text-[#1E1E1E]'
                              : step > s.num
                              ? 'bg-[#7ED6B7] text-[#1E1E1E] cursor-pointer'
                              : 'bg-[#FAF4EC] dark:bg-[#1E1E1E] text-[#1E1E1E] dark:text-[#FAF4EC] border border-[#1E1E1E]/15 dark:border-[#FAF4EC]/20'
                          }`}
                        >
                          <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">
                            {step > s.num ? '✓' : s.displayNum}
                          </span>
                          <span className="hidden sm:inline text-[11px]">{s.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="w-full h-2 bg-[#FAF4EC] dark:bg-[#FAF4EC]/15 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-[#A78BFA] rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col relative">
                    <AnimatePresence mode="wait" initial={false}>
                      {/* STEP 1: SERVICE */}
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.25 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-6">
                            {isAr ? 'ما الخدمة التي تبحث عنها؟' : 'What are you looking for?'}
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
                                  className={`p-4 rounded-2xl border-2 text-start transition-colors duration-200 flex items-center justify-between gap-4 cursor-pointer ${
                                    isAuditOption ? 'sm:col-span-2' : ''
                                  } ${
                                    selected
                                      ? 'border-[#1E1E1E] bg-[#A78BFA] text-[#1E1E1E] dark:border-[#FAF4EC]'
                                      : 'border-[#1E1E1E]/12 dark:border-[#FAF4EC]/15 bg-[#FAF4EC] dark:bg-[#1E1E1E] text-[#1E1E1E] dark:text-[#FAF4EC] hover:border-[#1E1E1E] dark:hover:border-[#A78BFA]'
                                  }`}
                                >
                                  <div className="flex items-center gap-3.5">
                                    <div
                                      className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        selected
                                          ? 'bg-[#1E1E1E] text-[#FAF4EC]'
                                          : 'bg-[#FBE3E0] dark:bg-[#FAF4EC]/10 text-[#1E1E1E] dark:text-[#FAF4EC]'
                                      }`}
                                    >
                                      <opt.icon size={18} />
                                    </div>
                                    <div>
                                      <span className="font-semibold text-sm leading-tight block">
                                        {opt.label}
                                      </span>
                                      {opt.badge && (
                                        <span className="text-[11px] font-medium mt-0.5 block opacity-90">
                                          {opt.badge}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                  <div
                                    className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 border-2 ${
                                      selected
                                        ? 'border-[#1E1E1E] bg-[#1E1E1E] text-[#FAF4EC]'
                                        : 'border-[#1E1E1E]/30 dark:border-[#FAF4EC]/35'
                                    }`}
                                  >
                                    {selected && <CheckCircle size={12} />}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          {errors.service && (
                            <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1.5 rounded-full inline-block mt-1">
                              {errors.service}
                            </p>
                          )}
                        </motion.div>
                      )}

                      {/* STEP 2: BUDGET */}
                      {step === 2 && !isFreeAudit && (
                        <motion.div
                          key="step2"
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.25 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-6">
                            {isAr
                              ? 'ما ميزانيتك الشهرية التقريبية؟'
                              : 'What is your estimated monthly budget?'}
                          </h3>
                          <div className="flex flex-col gap-3 mb-4">
                            {budgetOptions.map((opt) => {
                              const selected = form.budget === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleOptionSelect('budget', opt.id)}
                                  className={`p-4 rounded-2xl border-2 text-start transition-colors duration-200 flex items-center justify-between cursor-pointer ${
                                    selected
                                      ? 'border-[#1E1E1E] bg-[#FFD166] text-[#1E1E1E]'
                                      : 'border-[#1E1E1E]/12 dark:border-[#FAF4EC]/15 bg-[#FAF4EC] dark:bg-[#1E1E1E] text-[#1E1E1E] dark:text-[#FAF4EC] hover:border-[#1E1E1E] dark:hover:border-[#A78BFA]'
                                  }`}
                                >
                                  <span className="font-heading font-bold text-base sm:text-lg">
                                    {opt.label}
                                  </span>
                                  <div
                                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                      selected
                                        ? 'border-[#1E1E1E] bg-[#1E1E1E] text-[#FAF4EC]'
                                        : 'border-[#1E1E1E]/30 dark:border-[#FAF4EC]/35'
                                    }`}
                                  >
                                    {selected && <CheckCircle size={14} />}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                          {errors.budget && (
                            <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1.5 rounded-full inline-block mt-1">
                              {errors.budget}
                            </p>
                          )}
                        </motion.div>
                      )}

                      {/* STEP 3: GOALS / DETAILS */}
                      {step === 3 && !isFreeAudit && (
                        <motion.div
                          key="step3"
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.25 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-6">
                            {isAr ? 'أخبرنا عن مشروعك' : 'Tell us a bit about your project'}
                          </h3>
                          <div className="mb-5">
                            <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                              {isAr ? 'تفاصيل المشروع وأهدافك *' : 'PROJECT DETAILS & GOALS *'}
                            </label>
                            <textarea
                              id="contact-message"
                              name="projectDetails"
                              rows={5}
                              value={form.projectDetails}
                              onChange={handleChange}
                              placeholder={
                                isAr
                                  ? 'أخبرنا عن علامتك التجارية وما ترغب في تحقيقه...'
                                  : 'Tell us about your brand and what you want to achieve...'
                              }
                              className={fieldClass('projectDetails')}
                            />
                            {errors.projectDetails && (
                              <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-2">
                                {errors.projectDetails}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-2">
                            <div className="min-w-0 w-full">
                              <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                {isAr ? 'اليوم المفضل (اختياري)' : 'PREFERRED DATE (OPTIONAL)'}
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
                              <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                {isAr ? 'الوقت المفضل (اختياري)' : 'PREFERRED TIME (OPTIONAL)'}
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

                      {/* STEP 4: FINAL CONTACT STEP */}
                      {step === 4 && (
                        <motion.div
                          key={isFreeAudit ? 'step4-audit' : 'step4-full'}
                          variants={formVariants}
                          initial="hidden"
                          animate="enter"
                          exit="exit"
                          transition={{ duration: 0.25 }}
                          className="flex flex-col justify-center w-full py-2"
                        >
                          <h3 className="font-heading text-2xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                            {isFreeAudit
                              ? isAr
                                ? 'أين نرسل لك التدقيق المجاني؟'
                                : 'Where should we send your free audit?'
                              : isAr
                              ? 'كيف نتواصل معك؟'
                              : 'Where should we send your plan?'}
                          </h3>
                          {isFreeAudit && (
                            <p className="text-sm text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 mb-6">
                              {isAr
                                ? 'أرسل لنا رابط صفحتك وسنرد عليك بـ 3 خطوات عملية خلال 48 ساعة.'
                                : "Share your page and we'll send 3 quick wins within 48 hours."}
                            </p>
                          )}

                          {isFreeAudit ? (
                            <div className="space-y-4 mb-4">
                              <div>
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr ? 'الاسم *' : 'NAME *'}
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
                                  <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-1.5">
                                    {errors.name}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr ? 'رقم الواتساب *' : 'WHATSAPP NUMBER *'}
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
                                  <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-1.5">
                                    {errors.phone}
                                  </p>
                                )}
                              </div>

                              <div>
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr
                                    ? 'رابط Instagram أو الموقع الإلكتروني *'
                                    : 'INSTAGRAM OR WEBSITE LINK *'}
                                </label>
                                <input
                                  type="text"
                                  name="pageLink"
                                  value={form.pageLink}
                                  onChange={handleChange}
                                  placeholder="@yourbrand or https://yourbrand.com"
                                  dir="ltr"
                                  className={fieldClass('pageLink')}
                                />
                                {errors.pageLink && (
                                  <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-1.5">
                                    {errors.pageLink}
                                  </p>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 mt-4">
                              <div>
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr ? 'الاسم *' : 'YOUR NAME *'}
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
                                  <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-1.5">
                                    {errors.name}
                                  </p>
                                )}
                              </div>
                              <div>
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr ? 'اسم العلامة / الشركة' : 'BRAND / COMPANY NAME'}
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
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr ? 'البريد الإلكتروني *' : 'EMAIL ADDRESS *'}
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
                                  <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-1.5">
                                    {errors.email}
                                  </p>
                                )}
                              </div>
                              <div className="sm:col-span-2">
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr ? 'رقم الموبايل / واتساب' : 'PHONE / WHATSAPP'}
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
                                <label className="block font-label text-[11px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-2">
                                  {isAr
                                    ? 'رابط Instagram أو الموقع الإلكتروني'
                                    : 'INSTAGRAM OR WEBSITE LINK'}
                                </label>
                                <input
                                  type="text"
                                  name="pageLink"
                                  value={form.pageLink}
                                  onChange={handleChange}
                                  placeholder="@yourbrand or https://yourbrand.com"
                                  dir="ltr"
                                  className={fieldClass('pageLink')}
                                />
                                {errors.pageLink && (
                                  <p className="text-xs font-semibold text-[#1E1E1E] bg-[#FF8FB1] px-3 py-1 rounded-full inline-block mt-1.5">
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

                  {/* Navigation Buttons: Pills, ONE arrow */}
                  <div className="mt-8 pt-6 border-t border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 flex items-center justify-between">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="px-5 py-2.5 rounded-full font-label border-[1.5px] border-[#1E1E1E] dark:border-[#FAF4EC] text-[#1E1E1E] dark:text-[#FAF4EC] hover:bg-[#1E1E1E] hover:text-[#FAF4EC] dark:hover:bg-[#FAF4EC] dark:hover:text-[#1E1E1E] transition-colors cursor-pointer"
                      >
                        {isAr ? 'السابق' : 'Back'}
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 4 ? (
                      <Button type="button" onClick={handleNext} variant="primary" size="md">
                        {isAr ? 'التالي ←' : 'Next Step →'}
                      </Button>
                    ) : (
                      <Button
                        type="submit"
                        onClick={handleSubmit}
                        variant="primary"
                        size="md"
                        disabled={loading}
                      >
                        {loading
                          ? isAr
                            ? 'جاري الإرسال...'
                            : 'Sending...'
                          : isFreeAudit
                          ? isAr
                            ? 'احصل على تدقيقي المجاني ←'
                            : 'Get My Free Audit →'
                          : isAr
                          ? 'إرسال الطلب ←'
                          : 'Submit Request →'}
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
