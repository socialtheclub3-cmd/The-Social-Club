import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, User, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { blogService, defaultBlogPosts } from '../services/blogService';
import type { BlogPost as BlogPostType } from '../data/blogData';
import AnimatedSection from '../components/ui/AnimatedSection';
import SEO from '../components/SEO';
import { goToFreeAuditForm } from '../utils/contactHelper';
import { localizePath } from '../utils/i18nRouting';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { lang } = useApp();
  const navigate = useNavigate();
  const isAr = lang === 'ar';

  const [post, setPost] = useState<BlogPostType | null>(() => {
    const local = blogService.getPostsLocal();
    return local.find((p) => p.id === id) || defaultBlogPosts.find((p) => p.id === id) || null;
  });
  const [loading, setLoading] = useState(!post);

  useEffect(() => {
    const unsubscribe = blogService.subscribe((posts) => {
      const allPosts = posts && posts.length > 0 ? posts : defaultBlogPosts;
      const found = allPosts.find((p) => p.id === id);
      if (found) {
        setPost(found);
        setLoading(false);
      } else if (!post) {
        navigate(localizePath('/blog', lang));
      }
    });
    return () => unsubscribe();
  }, [id, lang, navigate, post]);

  if (loading) return <div className="min-h-screen bg-[#FAF4EC] dark:bg-[#1E1E1E]" />;
  if (!post) return null;

  return (
    <div className="pt-24 min-h-screen bg-[#FAF4EC] dark:bg-[#1E1E1E] transition-colors duration-300">
      <SEO
        title={isAr ? post.titleAr : post.title}
        description={isAr ? post.excerptAr : post.excerpt}
        image={post.image}
        url={`/blog/${post.id}`}
      />
      <article className="pb-16">
        <div className="container-custom">
          <Link
            to={localizePath('/blog', lang)}
            className="inline-flex items-center text-sm font-semibold text-[#1E1E1E] dark:text-[#FAF4EC] underline underline-offset-4 mb-8"
          >
            {isAr ? '→ العودة للمدونة' : '← Back to Blog'}
          </Link>

          <AnimatedSection className="max-w-4xl mx-auto text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-[#FBE3E0] dark:bg-[#1E1E1E] border border-[#1E1E1E]/12 dark:border-[#FAF4EC]/20 text-[#1E1E1E] dark:text-[#A78BFA] rounded-full font-label text-[11px] mb-5">
              <Tag size={12} />
              <span>{isAr ? post.categoryAr : post.category}</span>
            </div>

            <h1 className="font-heading font-bold text-[32px] leading-[38px] md:text-[48px] md:leading-[54px] text-[#1E1E1E] dark:text-[#FAF4EC] mb-6">
              {isAr ? post.titleAr : post.title}
            </h1>

            <div className="flex items-center justify-center gap-6 text-xs font-medium text-[#1E1E1E]/80 dark:text-[#FAF4EC]/80">
              <span className="flex items-center gap-2">
                <Calendar size={15} />
                {isAr ? post.dateAr : post.date}
              </span>
              <span className="flex items-center gap-2">
                <User size={15} />
                {isAr ? post.authorAr : post.author}
              </span>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection delay={80} className="w-full max-w-5xl mx-auto px-4 sm:px-6 mb-12">
          <div className="aspect-video md:aspect-[21/9] rounded-3xl overflow-hidden border border-[#1E1E1E]/10 dark:border-[#FAF4EC]/15">
            <img
              src={post.image}
              alt={isAr ? post.titleAr : post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection delay={120} className="container-custom">
          <div
            className="max-w-3xl mx-auto"
            style={{ direction: isAr ? 'rtl' : 'ltr', textAlign: isAr ? 'right' : 'left' }}
          >
            {(isAr ? post.contentAr : post.content).split('\n').map((paragraph, idx) => {
              if (paragraph.trim().startsWith('###')) {
                return (
                  <h3
                    key={idx}
                    className="font-heading text-2xl font-bold mt-8 mb-3 text-[#1E1E1E] dark:text-[#FAF4EC]"
                  >
                    {paragraph.replace('###', '').trim()}
                  </h3>
                );
              }
              if (paragraph.trim().length === 0) return null;
              return (
                <p
                  key={idx}
                  className="text-[16px] leading-[28px] text-[#1E1E1E]/90 dark:text-[#FAF4EC]/90 mb-5"
                >
                  {paragraph.trim()}
                </p>
              );
            })}
          </div>
        </AnimatedSection>
      </article>

      {/* Solid Lavender CTA at bottom */}
      <section className="bg-[#A78BFA] text-[#1E1E1E] py-16 text-center">
        <div className="container-custom max-w-2xl">
          <h2 className="font-heading text-[28px] leading-[34px] md:text-[36px] md:leading-[40px] font-bold text-[#1E1E1E] mb-4">
            {isAr ? 'تريد تطبيق هذه الأفكار على علامتك؟' : 'Want a free audit of your page?'}
          </h2>
          <p className="text-[16px] leading-[26px] text-[#1E1E1E] mb-8">
            {isAr
              ? 'أرسل لنا رابط Instagram أو موقعك، وخلال 48 ساعة نرسل لك 3 خطوات عملية سريعة.'
              : "Send us your Instagram or website and we'll send you 3 quick wins within 48 hours."}
          </p>
          <a
            href={`${localizePath('/', lang)}#contact`}
            onClick={goToFreeAuditForm}
            className="inline-flex items-center justify-center px-8 py-4 rounded-full font-label bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#FAF4EC] hover:text-[#1E1E1E] transition-colors"
          >
            {isAr ? 'احصل على تدقيقي المجاني ←' : 'Get My Free Audit →'}
          </a>
        </div>
      </section>
    </div>
  );
};

export default BlogPost;
