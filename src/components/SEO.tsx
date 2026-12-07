import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useApp } from '../context/AppContext';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  noIndex?: boolean;
}

const SITE_URL = 'https://thesocialclubgrowth.com';
const DEFAULT_TITLE = 'The Social Club | Marketing Growth Agency in Egypt';
const DEFAULT_DESC_EN =
  'The Social Club is a marketing growth agency in Egypt. Social media, websites and lead funnels that help brands get seen, get leads and get booked.';
const DEFAULT_DESC_AR =
  'ذا سوشيال كلوب هي وكالة تسويق ونمو رقمي في مصر. نساعد العلامات التجارية على الانتشار وجلب العملاء وزيادة الحجوزات عبر السوشيال ميديا والمواقع ومسارات العملاء.';

const SEO: React.FC<SEOProps> = ({ title, description, image, url = '/', noIndex = false }) => {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const defaultDescription = isAr ? DEFAULT_DESC_AR : DEFAULT_DESC_EN;
  const defaultImage = `${SITE_URL}/og-image.jpg`;

  const seoTitle = title ? `${title} | The Social Club` : DEFAULT_TITLE;
  const seoDescription = description || defaultDescription;
  const seoImage = image || defaultImage;
  const normalizedPath = url === '/' ? '/' : url.startsWith('/') ? url : `/${url}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath}`;

  return (
    <Helmet>
      <title>{seoTitle}</title>
      <meta name="title" content={seoTitle} />
      <meta name="description" content={seoDescription} />
      <link rel="canonical" href={canonicalUrl} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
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
