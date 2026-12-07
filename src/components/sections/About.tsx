import React from 'react';
import { PenTool, Palette, Video, Megaphone } from 'lucide-react';
import AnimatedSection from '../ui/AnimatedSection';
import SectionHeading from '../ui/SectionHeading';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';

const About: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const t = translations[lang].about;

  const teamRoles = [
    {
      role: isAr ? 'المحتوى وكتابة النصوص' : 'Content & Copy',
      line: isAr
        ? 'أفكار، وكابشن، وسيناريوهات ريلز تعبّر عن صوت علامتك الحقيقي.'
        : 'Ideas, captions and reel scripts that sound like you.',
      color: '#A78BFA',
      icon: PenTool,
    },
    {
      role: isAr ? 'التصميم الجرافيكي' : 'Design',
      line: isAr
        ? 'بوستات وكاروسيل وإعلانات توقف التمرير وتلفت الانتباه.'
        : 'Posts, carousels and ads that stop the scroll.',
      color: '#FF8FB1',
      icon: Palette,
    },
    {
      role: isAr ? 'الفيديو والمونتاج' : 'Video',
      line: isAr
        ? 'ريلز قصيرة وسريعة الإيقاع مصممة بالطريقة التي يشاهد بها الناس فعلاً.'
        : 'Short, punchy reels made for how people actually watch.',
      color: '#FF8A3D',
      icon: Video,
    },
    {
      role: isAr ? 'الإعلانات المدفوعة' : 'Paid Ads',
      line: isAr
        ? 'حملات Meta و TikTok و Google، مع متابعة وتقارير كل أسبوع.'
        : 'Meta, TikTok and Google campaigns, tracked every week.',
      color: '#7ED6B7',
      icon: Megaphone,
    },
  ];

  return (
    <section
      id="about"
      className="section-padding brand-gradient-bg overflow-hidden transition-colors duration-300"
      aria-label="About The Social Club"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left */}
          <AnimatedSection direction="left">
            <SectionHeading eyebrow={t.badge} title={t.title} light />
            <p className="text-white/85 text-base leading-relaxed mt-6 max-w-lg">
              {t.p1}
            </p>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mt-4 max-w-lg">
              {t.p2}
            </p>

            {/* Operating Markets */}
            <div className="mt-8 pt-6 border-t border-white/15">
              <p className="text-xs font-black uppercase tracking-widest text-[#1E1E1E] mb-3">
                {isAr ? 'الأسواق التي نعمل معها' : 'Markets We Serve'}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { name: isAr ? 'مصر' : 'Egypt', flag: '🇪🇬' },
                  { name: isAr ? 'السعودية' : 'Saudi Arabia', flag: '🇸🇦' },
                  { name: isAr ? 'الإمارات' : 'UAE', flag: '🇦🇪' },
                  { name: isAr ? 'الشرق الأوسط والخليج' : 'MENA', flag: '🌍' },
                ].map((market) => (
                  <span
                    key={market.name}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold border border-white/15"
                  >
                    <span>{market.flag}</span>
                    <span>{market.name}</span>
                  </span>
                ))}
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                {isAr
                  ? 'نحب العمل مع: الكافيهات والمطاعم، العيادات، علامات التجميل والأزياء، والمتاجر الإلكترونية.'
                  : 'Built for: cafés & restaurants, clinics, beauty & fashion brands, and online stores.'}
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Team Roles */}
          <AnimatedSection direction="right" delay={150}>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-white/60 mb-6">
              {isAr ? 'الفريق الذي يعمل على علامتك' : 'THE TEAM BEHIND YOUR BRAND'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teamRoles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.role}
                    className="p-5 rounded-2xl border border-white/15 bg-white/10 hover:border-white/30 transition-all duration-300 flex flex-col gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${item.color}30`, border: `1px solid ${item.color}60` }}
                    >
                      <Icon size={18} style={{ color: item.color }} />
                    </div>
                    <div>
                      <h3 className="text-base font-black text-white leading-snug mb-1">
                        {item.role}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {item.line}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Founder Quote */}
            <div className="mt-6 p-5 rounded-2xl border border-white/20 bg-white/10">
              <p className="text-sm sm:text-base text-white italic leading-relaxed font-medium">
                {t.quote}
              </p>
              <p className="text-xs font-bold text-white/70 mt-2">
                {t.quoteAuthor}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default About;
