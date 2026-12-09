import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { goToFreeAuditForm } from '../../utils/contactHelper';
import { localizePath, getSwitchedPath } from '../../utils/i18nRouting';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const { lang, theme, toggleTheme } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const t = translations[lang].nav;
  const isAr = lang === 'ar';

  const homePath = localizePath('/', lang);
  const blogPath = localizePath('/blog', lang);
  const targetLang = lang === 'en' ? 'ar' : 'en';
  const switchedLangUrl = getSwitchedPath(location.pathname, targetLang, location.hash);

  const navLinks = [
    { label: t.home, href: `${homePath}#home`, isRoute: false },
    { label: t.services, href: `${homePath}#services`, isRoute: false },
    { label: t.work, href: `${homePath}#work`, isRoute: false },
    { label: t.about, href: `${homePath}#about`, isRoute: false },
    { label: isAr ? 'مسارات العمل' : 'Pricing', href: `${homePath}#pricing`, isRoute: false },
    { label: isAr ? 'المدونة' : 'Blog', href: blogPath, isRoute: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (href: string, isRoute: boolean) => {
    setActiveLink(href);
    setMenuOpen(false);

    if (isRoute || !href.includes('#')) {
      navigate(href);
      return;
    }

    const [pathPart, hashPart] = href.split('#');
    const targetPath = pathPart || '/';
    const isAlreadyOnHome =
      location.pathname === targetPath || location.pathname === `${targetPath}/`;

    if (!isAlreadyOnHome) {
      navigate(`${targetPath}#${hashPart}`);
      return;
    }

    const target = document.querySelector(`#${hashPart}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF4EC] dark:bg-[#1E1E1E] border-b border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 py-3'
            : 'bg-[#FAF4EC]/95 dark:bg-[#1E1E1E]/95 py-4'
        }`}
        role="banner"
      >
        <div className="container-custom flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to={`${homePath}#home`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(`${homePath}#home`, false);
            }}
            className="site-header__logo flex-shrink-0 focus-visible:outline-none"
            aria-label={isAr ? 'The Social Club — الرئيسية' : 'The Social Club — Home'}
          >
            <Logo className="h-10 sm:h-12" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.isRoute);
                }}
                className={`text-sm font-medium transition-colors duration-200 link-underline ${
                  activeLink === link.href
                    ? 'text-[#1E1E1E] dark:text-[#A78BFA] font-semibold'
                    : 'text-[#1E1E1E] dark:text-[#FAF4EC]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions: Language Link, Dark Mode Toggle & CTA (No Currency Selector) */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to={switchedLangUrl}
              hrefLang={targetLang}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border-[1.5px] border-[#1E1E1E]/20 dark:border-[#FAF4EC]/25 hover:border-[#1E1E1E] dark:hover:border-[#FAF4EC] text-[#1E1E1E] dark:text-[#FAF4EC] transition-colors cursor-pointer"
              title={lang === 'en' ? 'التحويل للغة العربية' : 'Switch to English'}
              aria-label={lang === 'en' ? 'التحويل إلى اللغة العربية' : 'Switch to English language'}
            >
              <Globe size={14} className="text-[#1E1E1E] dark:text-[#A78BFA]" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 rounded-full flex items-center justify-center border-[1.5px] border-[#1E1E1E]/20 dark:border-[#FAF4EC]/25 hover:border-[#1E1E1E] dark:hover:border-[#FAF4EC] text-[#1E1E1E] dark:text-[#FAF4EC] transition-colors cursor-pointer"
              title={
                theme === 'light'
                  ? isAr
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : isAr
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'
              }
              aria-label={
                theme === 'light'
                  ? isAr
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : isAr
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'
              }
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-[#FFD166]" />}
            </button>

            <Button
              href={`${homePath}#contact`}
              variant="primary"
              size="sm"
              id="nav-cta"
              onClick={(e) => {
                setMenuOpen(false);
                goToFreeAuditForm(e);
              }}
            >
              {t.cta}
            </Button>
          </div>

          {/* Mobile Header: Logo + Language Toggle + Hamburger ONLY */}
          <div className="flex lg:hidden items-center gap-2.5">
            <Link
              to={switchedLangUrl}
              hrefLang={targetLang}
              onClick={() => setMenuOpen(false)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium border-[1.5px] border-[#1E1E1E]/25 dark:border-[#FAF4EC]/25 text-[#1E1E1E] dark:text-[#FAF4EC]"
              title={lang === 'en' ? 'التحويل للغة العربية' : 'Switch to English'}
              aria-label={lang === 'en' ? 'التحويل إلى اللغة العربية' : 'Switch to English language'}
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </Link>

            <button
              type="button"
              className="flex items-center justify-center w-10 h-10 rounded-full text-[#1E1E1E] dark:text-[#FAF4EC] border-[1.5px] border-[#1E1E1E]/20 dark:border-[#FAF4EC]/20"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={
                menuOpen
                  ? isAr
                    ? 'إغلاق القائمة الرئيسية'
                    : 'Close navigation menu'
                  : isAr
                  ? 'فتح القائمة الرئيسية'
                  : 'Open navigation menu'
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              id="hamburger-btn"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div
          className="absolute inset-0 bg-[#1E1E1E]/60"
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={`absolute top-0 ${
            isAr ? 'left-0' : 'right-0'
          } h-full w-4/5 max-w-sm bg-[#FAF4EC] dark:bg-[#1E1E1E] flex flex-col transition-transform duration-300 ease-in-out border-s border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12 ${
            menuOpen ? 'translate-x-0' : isAr ? '-translate-x-full' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12">
            <Logo />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[#1E1E1E] dark:text-[#FAF4EC] border border-[#1E1E1E]/15 dark:border-[#FAF4EC]/20"
              aria-label={isAr ? 'إغلاق القائمة' : 'Close menu'}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col px-6 py-6 gap-1 flex-1" aria-label="Mobile navigation links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.isRoute);
                }}
                className="font-heading text-lg font-bold text-[#1E1E1E] dark:text-[#FAF4EC] py-3.5 border-b border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12"
              >
                {link.label}
              </Link>
            ))}

            {/* Dark Mode Toggle inside Mobile Menu */}
            <button
              type="button"
              onClick={toggleTheme}
              className="mt-5 flex items-center justify-between w-full px-4 py-3 rounded-full border-[1.5px] border-[#1E1E1E]/20 dark:border-[#FAF4EC]/25 text-sm font-medium text-[#1E1E1E] dark:text-[#FAF4EC]"
            >
              <span>
                {theme === 'light'
                  ? isAr
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : isAr
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'}
              </span>
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-[#FFD166]" />}
            </button>
          </nav>

          <div className="px-6 py-6 border-t border-[#1E1E1E]/10 dark:border-[#FAF4EC]/12">
            <Button
              href={`${homePath}#contact`}
              variant="primary"
              size="lg"
              className="w-full"
              onClick={(e) => {
                setMenuOpen(false);
                goToFreeAuditForm(e);
              }}
            >
              {t.cta}
            </Button>
            <p className="text-xs text-center text-[#1E1E1E]/80 dark:text-[#FAF4EC]/80 mt-3">
              {translations[lang].footer.tagline}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
