import { Globe, Lock, Menu, QrCode, X } from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types/portfolio';

interface HeaderProps {
  brandName: string;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenShareQr: () => void;
  onOpenAdminGate: () => void;
  isAdminActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  brandName,
  lang,
  onToggleLang,
  onOpenShareQr,
  onOpenAdminGate,
  isAdminActive,
}) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const t = TRANSLATIONS[lang];

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#overview', label: t.nav.overview },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#lifestyle', label: t.nav.lifestyle },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 thunder-gold-header backdrop-blur-md border-b border-amber-200/75 dark:border-stone-800/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#overview"
            className="text-base sm:text-lg font-semibold tracking-tight text-stone-900 dark:text-stone-50 whitespace-nowrap shrink-0 truncate max-w-[220px] sm:max-w-none"
          >
            {brandName}
          </a>

          {/* Zone 2: 4 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600 dark:text-stone-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-stone-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Minimal Menu trigger) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.menu}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <Menu className="w-4 h-4" />
              <span>{t.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Minimal Slide-Over Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
          <div
            className="fixed inset-0"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation Menu"
            className="relative z-10 w-full max-w-xs thunder-gold-card h-full border-l border-amber-200/80 dark:border-stone-800 p-6 flex flex-col justify-between shadow-2xl"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
                <span className="text-sm font-semibold text-stone-900 dark:text-stone-50 truncate">
                  {brandName}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={t.common.close}
                  className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-5 space-y-1 border-b border-stone-200 dark:border-stone-800">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-3 py-2.5 rounded-lg text-sm font-medium text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="py-5 space-y-3">
                <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800">
                  <span className="inline-flex items-center gap-2 text-sm text-stone-700 dark:text-stone-200">
                    <Globe className="w-4 h-4 text-orange-600" />
                    {t.nav.language}
                  </span>
                  <div className="flex items-center gap-1 p-0.5 bg-stone-200/70 dark:bg-stone-800 rounded-md">
                    <button
                      type="button"
                      onClick={() => onToggleLang('en')}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                        lang === 'en'
                          ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-white shadow-xs'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleLang('bn')}
                      className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                        lang === 'bn'
                          ? 'bg-white dark:bg-stone-950 text-stone-900 dark:text-white shadow-xs'
                          : 'text-stone-600 dark:text-stone-400'
                      }`}
                    >
                      বাংলা
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenShareQr();
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-stone-800 dark:text-stone-100 border border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors cursor-pointer"
                >
                  <QrCode className="w-4 h-4 text-orange-600" />
                  <span>{t.nav.shareQr}</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAdminGate();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>{isAdminActive ? t.nav.adminDashboard : t.nav.adminAccess}</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
