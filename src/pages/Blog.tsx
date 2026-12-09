import React, { useState, useEffect } from 'react';
import { Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import AnimatedSection from '../components/ui/AnimatedSection';
import { blogService, defaultBlogPosts } from '../services/blogService';
import type { BlogPost } from '../data/blogData';
import SEO from '../components/SEO';
import { goToFreeAuditForm } from '../utils/contactHelper';
import { localizePath } from '../utils/i18nRouting';

const Blog: React.FC = () => {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [posts, setPosts] = useState<BlogPost[]>(() => {
    const local = blogService.getPostsLocal();
    return local && local.length > 0 ? local : defaultBlogPosts;
  });
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const unsubscribe = blogService.subscribe((data) => {
      if (data && data.length > 0) {
        setPosts(data);
      } else {
        setPosts(defaultBlogPosts);
      }
    });
    return () => unsubscribe();
  }, []);

  const displayList = posts && posts.length > 0 ? posts : defaultBlogPosts;

  const categories = [
    { id: 'all', labelAr: 'جميع المقالات', labelEn: 'All Articles' },
    { id: 'Paid Advertising', labelAr: 'Paid Ads', labelEn: 'Paid Advertising' },
    { id: 'Web Development', labelAr: 'Web Development', labelEn: 'Web Development' },
    { id: 'Growth Analytics', labelAr: 'تحليلات النمو', labelEn: 'Growth Analytics' },
  ];

  const filteredPosts =
    selectedCategory === 'all'
      ? displayList
      : displayList.filter(
          (p) => p.category === selectedCategory || p.categoryAr === selectedCategory
        );

  return (
    <div className="pt-24 min-h-screen bg-[#FAF4EC] dark:bg-[#1E1E1E] transition-colors duration-300">
      <SEO
        title={isAr ? 'المدونة والمقالات' : 'Blog & Insights'}
        description={
          isAr
            ? 'أدلة عملية في Social Media و Paid Ads و Web Development ومسارات Leads للعلامات النامية في مصر والشرق الأوسط.'
            : 'Practical guides on social media, paid ads, websites, and lead funnels for growing brands in Egypt and MENA.'
        }
        url="/blog"
      />

      {/* Header */}
      <section className="pt-14 pb-10 overflow-hidden">
        <div className="container-custom">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#A78BFA]" aria-hidden="true" />
              <span>{isAr ? 'المركز المعرفي' : 'KNOWLEDGE HUB'}</span>
            </span>
            <h1 className="font-heading font-bold text-[40px] leading-[44px] md:text-[64px] md:leading-[64px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-5">
              {isAr ? 'أحدث الرؤى والأفكار' : 'Insights & Resources'}
            </h1>
            <p className="text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 text-[16px] leading-[26px] mb-8">
              {isAr
                ? 'أدلة عملية ونصائح واضحة في Digital Marketing و Web Development و Lead Generation.'
                : 'Practical frameworks and guides on social media, paid ads, websites, and lead generation.'}
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full font-label text-[11px] transition-colors cursor-pointer ${
                    selectedCategory === cat.id
                      ? 'bg-[#1E1E1E] text-[#FAF4EC] dark:bg-[#A78BFA] dark:text-[#1E1E1E]'
                      : 'bg-[#FBE3E0] dark:bg-[#1E1E1E] text-[#1E1E1E] dark:text-[#FAF4EC] border border-[#1E1E1E]/12 dark:border-[#FAF4EC]/20'
                  }`}
                >
                  {isAr ? cat.labelAr : cat.labelEn}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-padding pt-4">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post, i) => (
              <AnimatedSection key={post.id} delay={i * 70}>
                <Link
                  to={localizePath(`/blog/${post.id}`, lang)}
                  className="group block rounded-3xl overflow-hidden bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15 card-lift h-full flex flex-col"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={post.image}
                      alt={isAr ? post.titleAr : post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-4 ${
                        isAr ? 'right-4' : 'left-4'
                      } bg-[#1E1E1E] text-[#FAF4EC] font-label text-[10px] px-3.5 py-1.5 rounded-full`}
                    >
                      {isAr ? post.categoryAr : post.category}
                    </span>
                  </div>

                  <div className="p-6 md:p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-xs font-medium text-[#1E1E1E]/80 dark:text-[#FAF4EC]/80 mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={14} />
                        {isAr ? post.dateAr : post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <User size={14} />
                        {isAr ? post.authorAr : post.author}
                      </span>
                    </div>

                    <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1E1E1E] dark:text-[#FAF4EC] mb-3 leading-snug">
                      {isAr ? post.titleAr : post.title}
                    </h2>

                    <p className="text-[15px] leading-[24px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 flex-1">
                      {isAr ? post.excerptAr : post.excerpt}
                    </p>

                    <div className="mt-6">
                      <span className="inline-flex items-center px-5 py-2.5 rounded-full font-label bg-[#1E1E1E] text-[#FAF4EC] dark:bg-[#A78BFA] dark:text-[#1E1E1E]">
                        {isAr ? 'اقرأ المقال كاملاً ←' : 'Read Full Guide →'}
                      </span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          {/* Bottom Blog CTA Banner (Solid Charcoal, no gradient) */}
          <div className="mt-14 p-8 sm:p-12 rounded-3xl bg-[#1E1E1E] text-[#FAF4EC] text-center border border-[#FAF4EC]/15">
            <div className="max-w-2xl mx-auto">
              <span className="font-label text-[#A78BFA] block mb-3">
                {isAr ? 'لست متأكداً من أين تبدأ؟' : 'NOT SURE WHERE TO START?'}
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold mb-4 text-[#FAF4EC]">
                {isAr ? 'احصل على تدقيق مجاني لصفحتك.' : 'Get a free audit of your page.'}
              </h3>
              <p className="text-[16px] leading-[26px] text-[#FAF4EC]/85 mb-8">
                {isAr
                  ? 'أرسل لنا رابط Instagram أو موقعك الإلكتروني، وخلال 48 ساعة نرسل لك 3 خطوات عملية سريعة.'
                  : "Send us your Instagram or website. Within 48 hours, we'll send you 3 quick wins you can use right away."}
              </p>
              <a
                href={`${localizePath('/', lang)}#contact`}
                onClick={goToFreeAuditForm}
                className="inline-flex items-center justify-center px-8 py-4 rounded-full font-label bg-[#A78BFA] text-[#1E1E1E] hover:bg-[#FAF4EC] transition-colors"
              >
                {isAr ? 'احصل على تدقيقي المجاني ←' : 'Get My Free Audit →'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
