import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useApp } from '../context/AppContext';
import { getAlternateUrls, SITE_URL } from '../utils/i18nRouting';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  /** Language-neutral base path, e.g. "/", "/blog", "/blog/post-id", "/privacy", "/terms" */
  url?: string;
  noIndex?: boolean;
}

const DEFAULT_TITLE_EN = 'The Social Club | Marketing Growth Agency in Egypt';
const DEFAULT_TITLE_AR = 'ذا سوشيال كلوب | وكالة تسويق ونمو رقمي في مصر';

const DEFAULT_DESC_EN =
  'The Social Club is a marketing growth agency in Egypt. Social media, websites and lead funnels that help brands get seen, get leads and get booked.';
const DEFAULT_DESC_AR =
  'ذا سوشيال كلوب وكالة تسويق ونمو رقمي في مصر. سوشيال ميديا ومواقع وأنظمة جلب عملاء تساعد علامتك التجارية على الانتشار وجلب العملاء والحجوزات.';

const SEO: React.FC<SEOProps> = ({ title, description, image, url = '/', noIndex = false }) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const brandSuffix = isAr ? 'ذا سوشيال كلوب' : 'The Social Club';
  const defaultTitle = isAr ? DEFAULT_TITLE_AR : DEFAULT_TITLE_EN;
  const defaultDescription = isAr ? DEFAULT_DESC_AR : DEFAULT_DESC_EN;
  const defaultImage = `${SITE_URL}/og-image.jpg`;

  const seoTitle = title ? `${title} | ${brandSuffix}` : defaultTitle;
  const seoDescription = description || defaultDescription;
  const seoImage = image || defaultImage;

  const { enUrl, arUrl, xDefaultUrl } = getAlternateUrls(url);
  const canonicalUrl = isAr ? arUrl : enUrl;

  return (
    <Helmet htmlAttributes={{ lang: isAr ? 'ar' : 'en', dir: isAr ? 'rtl' : 'ltr' }}>
      <title>{seoTitle}</title>
      <meta name="title" content={seoTitle} />
      <meta name="description" content={seoDescription} />
      {!noIndex && <link rel="canonical" href={canonicalUrl} />}
      {!noIndex && <link rel="alternate" hrefLang="en" href={enUrl} />}
      {!noIndex && <link rel="alternate" hrefLang="ar" href={arUrl} />}
      {!noIndex && <link rel="alternate" hrefLang="x-default" href={xDefaultUrl} />}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content={isAr ? 'ar_EG' : 'en_US'} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
    </Helmet>
  );
};

export default SEO;
