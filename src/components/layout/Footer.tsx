import React, { useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../ui/Logo';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { localizePath } from '../../utils/i18nRouting';

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);
const TiktokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Footer: React.FC = () => {
  const { lang } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const t = translations[lang].footer;
  const tn = translations[lang].nav;
  const ts = translations[lang].services;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const homePath = localizePath('/', lang);
  const privacyPath = localizePath('/privacy', lang);
  const termsPath = localizePath('/terms', lang);

  const handleEmailClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('socialtheclub.3@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
    window.location.href = 'mailto:socialtheclub.3@gmail.com';
  };

  const footerNav = [
    { label: tn.home, href: `${homePath}#home` },
    { label: tn.services, href: `${homePath}#services` },
    { label: tn.work, href: `${homePath}#work` },
    { label: tn.process, href: `${homePath}#process` },
    { label: tn.about, href: `${homePath}#about` },
    { label: lang === 'ar' ? 'تواصل معنا' : 'Contact', href: `${homePath}#contact` },
  ];

  const footerServices = [ts.s1Title, ts.s2Title, ts.s3Title];

  const handleScroll = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const [pathPart, hashPart] = href.split('#');
    const targetPath = pathPart || homePath;
    const isAlreadyOnHome =
      location.pathname === targetPath || location.pathname === `${targetPath}/`;
    if (!isAlreadyOnHome) {
      navigate(`${targetPath}#${hashPart}`);
      return;
    }
    const target = document.querySelector(`#${hashPart}`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      className="bg-[#FBE3E0] dark:bg-[#1E1E1E] text-[#1E1E1E] dark:text-[#FAF4EC] border-t border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 transition-colors duration-300"
      role="contentinfo"
    >
      {/* Main Footer */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1 flex flex-col gap-5">
            <Logo />
            <p className="text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 text-[15px] leading-[24px] max-w-xs">
              {t.desc}
            </p>
            {/* Social Icons in Charcoal */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/the_socialclub.3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#A78BFA] hover:text-[#1E1E1E] dark:bg-[#FAF4EC] dark:text-[#1E1E1E] dark:hover:bg-[#A78BFA] flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.tiktok.com/@thesocialclub.3"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#A78BFA] hover:text-[#1E1E1E] dark:bg-[#FAF4EC] dark:text-[#1E1E1E] dark:hover:bg-[#A78BFA] flex items-center justify-center transition-colors duration-200"
                aria-label="TikTok"
              >
                <TiktokIcon />
              </a>
              <a
                href="https://www.facebook.com/share/1FC5LeU7fu/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#1E1E1E] text-[#FAF4EC] hover:bg-[#A78BFA] hover:text-[#1E1E1E] dark:bg-[#FAF4EC] dark:text-[#1E1E1E] dark:hover:bg-[#A78BFA] flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-5">
              {t.navTitle}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleScroll(item.href)}
                    className="text-[15px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 hover:underline underline-offset-4 transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-5">
              {t.servicesTitle}
            </h3>
            <ul className="flex flex-col gap-3">
              {footerServices.map((service) => (
                <li key={service}>
                  <a
                    href={`${homePath}#services`}
                    onClick={handleScroll(`${homePath}#services`)}
                    className="text-[15px] text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 hover:underline underline-offset-4 transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-label text-[#1E1E1E] dark:text-[#A78BFA] mb-5">
              {t.contactTitle}
            </h3>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:socialtheclub.3@gmail.com"
                  onClick={handleEmailClick}
                  className="flex items-center gap-3 text-[15px] text-[#1E1E1E] dark:text-[#FAF4EC] hover:underline underline-offset-4 transition-colors duration-200 group cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-full bg-[#1E1E1E] text-[#FAF4EC] dark:bg-[#FAF4EC] dark:text-[#1E1E1E] flex items-center justify-center flex-shrink-0">
                    <Mail size={14} />
                  </span>
                  <span className="break-all">
                    socialtheclub.3@gmail.com
                    {copiedEmail && (
                      <span className="ms-2 text-[11px] font-semibold bg-[#A78BFA] text-[#1E1E1E] px-2.5 py-0.5 rounded-full">
                        {lang === 'ar' ? 'تم النسخ' : 'Copied'}
                      </span>
                    )}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201043971900"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[15px] text-[#1E1E1E] dark:text-[#FAF4EC] hover:underline underline-offset-4 transition-colors duration-200 group"
                >
                  <span className="w-9 h-9 rounded-full bg-[#1E1E1E] text-[#FAF4EC] dark:bg-[#FAF4EC] dark:text-[#1E1E1E] flex items-center justify-center flex-shrink-0">
                    <MessageCircle size={14} />
                  </span>
                  <span>{t.whatsapp}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar with thin charcoal/10% hairline */}
      <div className="border-t border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85">
              {t.copyright}
            </p>
            <div className="flex items-center gap-3 px-3 border-s border-[#1E1E1E]/15 dark:border-[#FAF4EC]/15">
              <Link to={privacyPath} className="text-xs text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 hover:underline">
                {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>
              <span className="text-[#1E1E1E]/40 dark:text-[#FAF4EC]/40">·</span>
              <Link to={termsPath} className="text-xs text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85 hover:underline">
                {lang === 'ar' ? 'شروط الاستخدام' : 'Terms of Service'}
              </Link>
            </div>
          </div>
          <p className="text-xs font-medium text-[#1E1E1E]/85 dark:text-[#FAF4EC]/85">
            {t.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
