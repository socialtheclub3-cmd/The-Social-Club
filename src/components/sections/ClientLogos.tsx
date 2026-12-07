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
      className="py-10 bg-white dark:bg-[#1C1C1C] border-y border-[#1E1E1E]/8 dark:border-white/8"
      aria-label="Tools we work with"
    >
      <div className="container-custom mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1E1E1E]/45 dark:text-white/45 mb-5">
          {lang === 'ar' ? 'الأدوات والمنصات التي نعمل عليها' : 'TOOLS WE WORK WITH'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base font-bold text-[#1E1E1E]/75 dark:text-white/75">
          {TOOLS.map((tool, idx) => (
            <React.Fragment key={tool}>
              {idx > 0 && (
                <span className="text-[#A78BFA] select-none" aria-hidden="true">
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
