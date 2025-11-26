import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Header = () => {
  const { t, i18n } = useTranslation();
  const { scrollY } = useScroll();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerHeight = useTransform(scrollY, [0, 100], [80, 60]);
  const logoSize = useTransform(scrollY, [0, 100], [50, 40]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;

    if (lng === 'te') {
      document.body.style.fontFamily = "'Noto Sans Telugu', sans-serif";
    } else if (lng === 'hi') {
      document.body.style.fontFamily = "'Noto Sans Devanagari', sans-serif";
    } else {
      document.body.style.fontFamily = "'Inter', sans-serif";
    }
  };

  const navLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/news', label: t('nav.news') },
    { path: '/#categories', label: t('nav.categories') },
    { path: '/#ceo', label: t('nav.ceo') },
    { path: '/#contact', label: t('nav.contact') },
  ];

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'te', label: 'TE' },
    { code: 'hi', label: 'HI' },
  ];

  return (
    <motion.header
      style={{ height: headerHeight }}
      className="fixed top-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-b border-red-600/30 shadow-lg"
    >
      <div className="container mx-auto px-4 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            style={{ width: logoSize, height: logoSize }}
            className="rounded-full overflow-hidden border-2 border-red-600 shadow-lg"
            animate={{
              boxShadow: [
                '0 0 10px rgba(224, 0, 0, 0.5)',
                '0 0 20px rgba(224, 0, 0, 0.8)',
                '0 0 10px rgba(224, 0, 0, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <img
              src="/assets/logo-prtv.png"
              alt="PR TV NEWS"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src =
                  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"%3E%3Ccircle cx="250" cy="250" r="250" fill="%23E00000"/%3E%3Ctext x="250" y="250" text-anchor="middle" dominant-baseline="middle" font-family="Impact" font-size="80" fill="white" font-weight="bold"%3EPR%3C/text%3E%3Ctext x="250" y="300" text-anchor="middle" dominant-baseline="middle" font-family="Impact" font-size="50" fill="white" font-weight="bold"%3ETV NEWS%3C/text%3E%3C/svg%3E';
              }}
            />
          </motion.div>
          <div className="hidden md:block">
            <h1 className="text-xl font-black text-white tracking-wider" style={{ fontFamily: 'Impact, sans-serif' }}>
              PR TV NEWS
            </h1>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={`text-sm font-semibold transition-colors hover:text-red-500 ${
                location.pathname === link.path ? 'text-red-500' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-red-600/20 backdrop-blur-sm border border-red-600/50 rounded-full px-3 py-1.5">
            {languages.map((lang, index) => (
              <div key={lang.code} className="flex items-center">
                <button
                  onClick={() => changeLanguage(lang.code)}
                  className={`text-xs font-bold transition-colors ${
                    i18n.language === lang.code ? 'text-red-500' : 'text-white hover:text-red-400'
                  }`}
                >
                  {lang.label}
                </button>
                {index < languages.length - 1 && <span className="text-white/30 mx-1">|</span>}
              </div>
            ))}
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="lg:hidden bg-black/98 border-t border-red-600/30 py-4"
        >
          <nav className="container mx-auto px-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold transition-colors hover:text-red-500 ${
                  location.pathname === link.path ? 'text-red-500' : 'text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
