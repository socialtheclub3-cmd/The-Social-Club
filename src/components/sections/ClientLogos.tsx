import React from 'react';
import { useApp } from '../../context/AppContext';

const TOOLS = [
  'Meta Ads',
  'Google Ads',
  'TikTok Ads',
  'Shopify',
  'WordPress',
  'WooCommerce',
];

const ClientLogos: React.FC = () => {
  const { lang } = useApp();

  return (
    <section
      className="py-9 bg-[#FAF4EC] dark:bg-[#1E1E1E] border-y border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 transition-colors duration-300"
      aria-label="Tools we work with"
    >
      <div className="container-custom mx-auto text-center">
        <p className="font-label text-[#1E1E1E] dark:text-[#FAF4EC] mb-4">
          {lang === 'ar' ? 'الأدوات والمنصات التي نعمل عليها' : 'TOOLS WE WORK WITH'}
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[15px] font-medium text-[#1E1E1E] dark:text-[#FAF4EC]"
          dir="ltr"
        >
          {TOOLS.map((tool, idx) => (
            <React.Fragment key={tool}>
              {idx > 0 && (
                <span className="text-[#1E1E1E]/40 dark:text-[#FAF4EC]/40 select-none" aria-hidden="true">
                  ·
                </span>
              )}
              <span>{tool}</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientLogos;
