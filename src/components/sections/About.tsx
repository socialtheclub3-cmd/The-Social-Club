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
        ? 'أفكار، وكابشن، وسيناريوهات Reels تعبّر عن صوت علامتك الحقيقي.'
        : 'Ideas, captions and reel scripts that sound like you.',
      color: '#A78BFA',
      icon: PenTool,
    },
    {
      role: isAr ? 'التصميم الجرافيكي' : 'Design',
      line: isAr
        ? 'بوستات وكاروسيل و Ads توقف التمرير وتلفت الانتباه.'
        : 'Posts, carousels and ads that stop the scroll.',
      color: '#FF8FB1',
      icon: Palette,
    },
    {
      role: isAr ? 'الفيديو والمونتاج' : 'Video',
      line: isAr
        ? 'Reels قصيرة وسريعة الإيقاع مصممة بالطريقة التي يشاهد بها الناس فعلاً.'
        : 'Short, punchy reels made for how people actually watch.',
      color: '#FFD166',
      icon: Video,
    },
    {
      role: isAr ? 'Paid Ads والإعلانات' : 'Paid Ads',
      line: isAr
        ? 'حملات Meta و TikTok و Google، مع متابعة وتقارير كل أسبوع.'
        : 'Meta, TikTok and Google campaigns, tracked every week.',
      color: '#7ED6B7',
      icon: Megaphone,
    },
  ];

  const markets: { name: string; flagCode?: string }[] = [
    { name: isAr ? 'مصر' : 'Egypt', flagCode: 'eg' },
    { name: isAr ? 'السعودية' : 'Saudi Arabia', flagCode: 'sa' },
    { name: isAr ? 'الإمارات' : 'UAE', flagCode: 'ae' },
    { name: isAr ? 'الشرق الأوسط والخليج' : 'MENA' },
  ];

  return (
    <section
      id="about"
      className="section-padding bg-[#FAF4EC] dark:bg-[#1E1E1E] overflow-hidden transition-colors duration-300"
      aria-label="About The Social Club"
    >
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <AnimatedSection direction="left">
            <SectionHeading eyebrow={t.badge} title={t.title} />
            <p className="text-[#1E1E1E]/90 dark:text-[#FAF4EC]/90 text-[16px] leading-[26px] mt-5 max-w-lg">
              {t.p1}
            </p>
            <p className="text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 text-[16px] leading-[26px] mt-4 max-w-lg">
              {t.p2}
            </p>

            {/* Operating Markets (flagcdn images, no emoji flags) */}
            <div className="mt-8 pt-6 border-t border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12">
              <p className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-3.5">
                {isAr ? 'الأسواق التي نعمل معها' : 'MARKETS WE SERVE'}
              </p>
              <div className="flex flex-wrap gap-2.5 mb-4">
                {markets.map((market) => (
                  <span
                    key={market.name}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBE3E0] dark:bg-[#1E1E1E] text-[#1E1E1E] dark:text-[#FAF4EC] text-xs font-medium border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/20"
                  >
                    {market.flagCode && (
                      <img
                        src={`https://flagcdn.com/w20/${market.flagCode}.png`}
                        alt={market.name}
                        width={16}
                        height={12}
                        className="w-4 h-3 object-cover rounded-[2px]"
                      />
                    )}
                    <span>{market.name}</span>
                  </span>
                ))}
              </div>
              <p className="text-sm text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 leading-relaxed">
                {isAr
                  ? 'نحب العمل مع: الكافيهات والمطاعم، العيادات، علامات التجميل والأزياء، والمتاجر الإلكترونية.'
                  : 'Built for: cafés & restaurants, clinics, beauty & fashion brands, and online stores.'}
              </p>
            </div>
          </AnimatedSection>

          {/* Right: Blush Role Cards & Quote Card */}
          <AnimatedSection direction="right" delay={100}>
            <p className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-5">
              {isAr ? 'الفريق الذي يعمل على علامتك' : 'THE TEAM BEHIND YOUR BRAND'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {teamRoles.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.role}
                    className="p-5 rounded-3xl bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15 flex flex-col gap-3"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon size={18} className="text-[#1E1E1E]" strokeWidth={2.2} />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-1">
                        {item.role}
                      </h3>
                      <p className="text-[14px] leading-[22px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85">
                        {item.line}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Founder Quote in Blush */}
            <div className="mt-5 p-6 rounded-3xl bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15">
              <p className="text-[16px] leading-[26px] text-[#1E1E1E] dark:text-[#FAF4EC] font-medium">
                {t.quote}
              </p>
              <p className="text-xs font-semibold text-[#1E1E1E]/80 dark:text-[#A78BFA] mt-2">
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
