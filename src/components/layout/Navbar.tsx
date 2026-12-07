import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, Globe, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../ui/Logo';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';
import type { Currency } from '../../context/AppContext';
import { translations } from '../../data/translations';
import { goToFreeAuditForm } from '../../utils/contactHelper';
import { localizePath, getSwitchedPath } from '../../utils/i18nRouting';

const currencies: { value: Currency; label: string; flag: string }[] = [
  { value: 'USD', label: 'USD ($)', flag: 'us' },
  { value: 'SAR', label: 'SAR (ر.س)', flag: 'sa' },
  { value: 'AED', label: 'AED (د.إ)', flag: 'ae' },
  { value: 'EGP', label: 'EGP (ج.م)', flag: 'eg' },
];

const CurrencyDropdown: React.FC<{
  currency: Currency;
  setCurrency: (c: Currency) => void;
  isMobile?: boolean;
}> = ({ currency, setCurrency, isMobile }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selected = currencies.find((c) => c.value === currency) || currencies[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 bg-[#1E1E1E]/5 dark:bg-white/10 hover:bg-[#1E1E1E]/10 dark:hover:bg-white/20 text-[#1E1E1E] dark:text-white rounded-full font-bold transition-all ${
          isMobile ? 'px-2 py-1 text-[10px]' : 'px-3 py-1.5 text-xs'
        }`}
        aria-label="Select currency"
      >
        <img
          src={`https://flagcdn.com/w20/${selected.flag}.png`}
          alt={selected.value}
          className="w-3.5 h-2.5 sm:w-4 sm:h-3 object-cover rounded-sm shadow-sm"
        />
        <span>{selected.value}</span>
        <ChevronDown
          size={isMobile ? 12 : 14}
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-white dark:bg-[#1E1E1E] rounded-xl shadow-xl border border-[#1E1E1E]/10 dark:border-white/10 py-2 w-32 sm:w-36 z-[9000] overflow-hidden">
          {currencies.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setCurrency(opt.value);
                setIsOpen(false);
              }}
              className={`flex items-center gap-2.5 w-full px-4 py-2.5 text-xs font-bold text-left transition-colors ${
                currency === opt.value
                  ? 'bg-[#A78BFA]/10 text-[#A78BFA]'
                  : 'text-[#1E1E1E] dark:text-white hover:bg-[#1E1E1E]/5 dark:hover:bg-white/5'
              }`}
            >
              <img
                src={`https://flagcdn.com/w20/${opt.flag}.png`}
                alt={opt.value}
                className="w-4 h-3 object-cover rounded-sm shadow-sm"
              />
              <span>{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const { lang, theme, toggleTheme, currency, setCurrency } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const t = translations[lang].nav;

  const homePath = localizePath('/', lang);
  const blogPath = localizePath('/blog', lang);
  const targetLang = lang === 'en' ? 'ar' : 'en';
  const switchedLangUrl = getSwitchedPath(location.pathname, targetLang, location.hash);

  const navLinks = [
    { label: t.home, href: `${homePath}#home`, isRoute: false },
    { label: t.services, href: `${homePath}#services`, isRoute: false },
    { label: t.work, href: `${homePath}#work`, isRoute: false },
    { label: t.about, href: `${homePath}#about`, isRoute: false },
    { label: lang === 'ar' ? 'مسارات العمل' : 'Pricing', href: `${homePath}#pricing`, isRoute: false },
    { label: lang === 'ar' ? 'المدونة' : 'Blog', href: blogPath, isRoute: true },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FBF6EF]/95 dark:bg-[#121212]/90 backdrop-blur-md shadow-sm border-b border-[#1E1E1E]/5 dark:border-white/10 py-3'
            : 'bg-transparent py-5'
        }`}
        role="banner"
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <Link
            to={`${homePath}#home`}
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(`${homePath}#home`, false);
            }}
            className="flex-shrink-0 focus-visible:outline-none"
            aria-label={lang === 'ar' ? 'ذا سوشيال كلوب — الرئيسية' : 'The Social Club — Home'}
          >
            <Logo className="h-11 sm:h-12" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.isRoute);
                }}
                className={`text-xs xl:text-sm font-semibold transition-colors duration-200 link-underline ${
                  activeLink === link.href
                    ? 'text-[#A78BFA]'
                    : 'text-[#1E1E1E]/80 dark:text-white/80 hover:text-[#1E1E1E] dark:hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions: Language Link, Currency, Theme Toggle & CTA */}
          <div className="hidden lg:flex items-center gap-2.5 xl:gap-3">
            {/* Language Switcher Link */}
            <Link
              to={switchedLangUrl}
              hrefLang={targetLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#1E1E1E]/5 dark:bg-white/10 hover:bg-[#1E1E1E]/10 dark:hover:bg-white/20 text-[#1E1E1E] dark:text-white transition-all cursor-pointer"
              title={lang === 'en' ? 'التحويل للغة العربية' : 'Switch to English'}
              aria-label={lang === 'en' ? 'التحويل إلى اللغة العربية' : 'Switch to English language'}
            >
              <Globe size={14} className="text-[#A78BFA]" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </Link>

            {/* Currency Switcher */}
            <CurrencyDropdown currency={currency} setCurrency={setCurrency} />

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1E1E1E]/5 dark:bg-white/10 hover:bg-[#1E1E1E]/10 dark:hover:bg-white/20 text-[#1E1E1E] dark:text-white transition-all cursor-pointer"
              title={
                theme === 'light'
                  ? lang === 'ar'
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : lang === 'ar'
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'
              }
              aria-label={
                theme === 'light'
                  ? lang === 'ar'
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : lang === 'ar'
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'
              }
            >
              {theme === 'light' ? (
                <Moon size={16} className="text-[#1E1E1E] dark:text-white" />
              ) : (
                <Sun size={16} className="text-[#FFD166]" />
              )}
            </button>

            {/* CTA Button */}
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

          {/* Mobile & Tablet Actions */}
          <div className="flex lg:hidden items-center gap-2">
            <CurrencyDropdown currency={currency} setCurrency={setCurrency} isMobile />

            <Link
              to={switchedLangUrl}
              hrefLang={targetLang}
              onClick={() => setMenuOpen(false)}
              className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#1E1E1E]/5 dark:bg-white/10 text-[#1E1E1E] dark:text-white"
              title={lang === 'en' ? 'التحويل للغة العربية' : 'Switch to English'}
              aria-label={lang === 'en' ? 'التحويل إلى اللغة العربية' : 'Switch to English language'}
            >
              {lang === 'en' ? 'عربي' : 'EN'}
            </Link>

            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1E1E1E]/5 dark:bg-white/10 text-[#1E1E1E] dark:text-white"
              title={
                theme === 'light'
                  ? lang === 'ar'
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : lang === 'ar'
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'
              }
              aria-label={
                theme === 'light'
                  ? lang === 'ar'
                    ? 'تفعيل الوضع الليلي'
                    : 'Switch to Dark Mode'
                  : lang === 'ar'
                  ? 'تفعيل الوضع النهاري'
                  : 'Switch to Light Mode'
              }
            >
              {theme === 'light' ? <Moon size={16} /> : <Sun size={16} className="text-[#FFD166]" />}
            </button>

            <button
              className="flex items-center justify-center w-10 h-10 rounded-lg text-[#1E1E1E] dark:text-white hover:bg-[#1E1E1E]/10 dark:hover:bg-white/10 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={
                menuOpen
                  ? lang === 'ar'
                    ? 'إغلاق القائمة الرئيسية'
                    : 'Close navigation menu'
                  : lang === 'ar'
                  ? 'فتح القائمة الرئيسية'
                  : 'Open navigation menu'
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              id="hamburger-btn"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={`absolute top-0 ${
            lang === 'ar' ? 'left-0' : 'right-0'
          } h-full w-4/5 max-w-sm bg-[#FBF6EF] dark:bg-[#1A1A1A] flex flex-col transition-transform duration-300 ease-in-out ${
            menuOpen ? 'translate-x-0' : lang === 'ar' ? '-translate-x-full' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#1E1E1E]/10 dark:border-white/10">
            <Logo />
            <button
              onClick={() => setMenuOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-[#1E1E1E] dark:text-white hover:bg-[#1E1E1E]/10 dark:hover:bg-white/10"
              aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
            >
              <X size={22} />
            </button>
          </div>

          <nav className="flex flex-col px-6 py-8 gap-2 flex-1" aria-label="Mobile navigation links">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href, link.isRoute);
                }}
                className="text-lg font-bold text-[#1E1E1E] dark:text-white py-3 border-b border-[#1E1E1E]/8 dark:border-white/10 hover:text-[#A78BFA] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="px-6 py-8 border-t border-[#1E1E1E]/10 dark:border-white/10">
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
            <p className="text-xs text-center text-[#1E1E1E]/40 dark:text-white/40 mt-3">
              {translations[lang].footer.tagline}
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
