import { onAuthStateChanged, type User } from 'firebase/auth';
import { RefreshCw } from 'lucide-react';
import React from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminPinModal } from './components/AdminPinModal';
import { BentoGrid } from './components/BentoGrid';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ShareQrModal } from './components/ShareQrModal';
import { ToastStack, type ToastMessage } from './components/ToastBanner';
import { TopFilmstrip } from './components/TopFilmstrip';
import { WidgetModal } from './components/WidgetModal';
import { DEMO_PROFILE, DEMO_WIDGET_SETTINGS, localizePortfolioBundle } from './data/demoData';
import { TRANSLATIONS } from './i18n/translations';
import { auth, isAuthorizedAdminUser, testConnection } from './lib/firebase';
import { isValidHexColor } from './lib/security';
import {
  loadFilmstripPhotos,
  loadFilmstripVisibility,
  saveFilmstripPhotos,
  saveFilmstripVisibility,
} from './services/filmstripStorage';
import {
  fetchPublicPortfolio,
  type PublicPortfolioBundle,
} from './services/portfolioService';
import type {
  AnyWidgetKey,
  FilmstripPhoto,
  Language,
  PortfolioProfile,
  WidgetSettings,
} from './types/portfolio';

function PortfolioShell() {
  const [lang, setLang] = React.useState<Language>(() => {
    try {
      const saved = localStorage.getItem('ekramul_ui_lang');
      return saved === 'bn' ? 'bn' : 'en';
    } catch {
      return 'en';
    }
  });

  const [bundle, setBundle] = React.useState<PublicPortfolioBundle | null>(null);
  const [previewProfile, setPreviewProfile] = React.useState<PortfolioProfile | null>(null);
  const [previewSettings, setPreviewSettings] = React.useState<WidgetSettings | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [loadError, setLoadError] = React.useState<string | null>(null);

  const [activeWidget, setActiveWidget] = React.useState<AnyWidgetKey | null>(null);
  const [shareQrOpen, setShareQrOpen] = React.useState(false);
  const [contactTab, setContactTab] = React.useState<'appointment' | 'message'>('appointment');

  // Admin gate state (PIN token kept strictly in JS memory, never localStorage)
  const [firebaseUser, setFirebaseUser] = React.useState<User | null>(null);
  const [pinToken, setPinToken] = React.useState<string | null>(null);
  const [pinModalOpen, setPinModalOpen] = React.useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = React.useState(false);

  // Top 35mm Filmstrip state (auto-persisted in localStorage)
  const [filmstripPhotos, setFilmstripPhotos] = React.useState<FilmstripPhoto[]>(() =>
    loadFilmstripPhotos()
  );
  const [filmstripVisible, setFilmstripVisible] = React.useState<boolean>(() =>
    loadFilmstripVisibility()
  );

  const [toasts, setToasts] = React.useState<ToastMessage[]>([]);

  const notify = React.useCallback((type: ToastMessage['type'], text: string) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, type, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const handleToggleLang = (nextLang: Language) => {
    setLang(nextLang);
    try {
      localStorage.setItem('ekramul_ui_lang', nextLang);
    } catch {
      // ignore
    }
  };

  const handleUpdateFilmstripPhotos = React.useCallback((nextPhotos: FilmstripPhoto[]) => {
    const saved = saveFilmstripPhotos(nextPhotos);
    setFilmstripPhotos(saved);
  }, []);

  const handleToggleFilmstripVisibility = React.useCallback((nextVisible: boolean) => {
    saveFilmstripVisibility(nextVisible);
    setFilmstripVisible(nextVisible);
  }, []);

  const loadPortfolio = React.useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await fetchPublicPortfolio();
      setBundle(data);
      setPreviewProfile(null);
      setPreviewSettings(null);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Unable to load portfolio data.');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    testConnection();
    loadPortfolio();
    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (!user) {
        setAdminDashboardOpen(false);
      }
    });
    return unsub;
  }, [loadPortfolio]);

  const localizedBundle = React.useMemo(
    () => (bundle ? localizePortfolioBundle(bundle, lang) : null),
    [bundle, lang]
  );

  const activeProfile = previewProfile || localizedBundle?.profile || DEMO_PROFILE;
  const activeSettings = previewSettings || localizedBundle?.widgetSettings || DEMO_WIDGET_SETTINGS;
  const t = TRANSLATIONS[lang];

  // Apply Theme Preset & Custom Accent Color to root element
  React.useEffect(() => {
    const root = document.documentElement;
    if (activeProfile.themePreset === 'ember-dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const accent = isValidHexColor(activeProfile.accentColor)
      ? activeProfile.accentColor
      : '#FF5C00';
    root.style.setProperty('--accent-primary', accent);
  }, [activeProfile.themePreset, activeProfile.accentColor]);

  const isAdminAuthenticated = Boolean(pinToken && isAuthorizedAdminUser(firebaseUser));

  const handleOpenAdminGate = () => {
    if (isAdminAuthenticated) {
      setAdminDashboardOpen(true);
    } else {
      setPinModalOpen(true);
    }
  };

  const handleJumpToContact = (tab: 'appointment' | 'message') => {
    setContactTab(tab);
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const themeCanvasClass =
    activeProfile.themePreset === 'ember-dark'
      ? 'bg-stone-950 text-stone-100'
      : activeProfile.themePreset === 'warm-ivory'
        ? 'text-stone-950'
        : activeProfile.themePreset === 'solar-slate'
          ? 'text-slate-950'
          : 'text-stone-950';

  if (loading && !bundle) {
    return (
      <div className="min-h-screen thunder-gold-canvas flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 rounded-xl thunder-gradient-bg mx-auto animate-pulse" />
          <p className="text-sm font-medium text-stone-700">{t.app.loading}</p>
        </div>
      </div>
    );
  }

  if (loadError && !bundle) {
    return (
      <div className="min-h-screen thunder-gold-canvas flex items-center justify-center p-6">
        <div className="max-w-md w-full thunder-gold-card border border-amber-200/80 rounded-2xl p-6 text-center space-y-4">
          <h2 className="text-lg font-bold text-stone-900">{t.app.loadErrorTitle}</h2>
          <p className="text-sm text-stone-600 break-words">{loadError}</p>
          <button
            type="button"
            onClick={loadPortfolio}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white thunder-gradient-bg cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t.app.retry}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen thunder-gold-canvas transition-colors ${themeCanvasClass}`}>
      <Header
        brandName={activeProfile.brandName}
        lang={lang}
        onToggleLang={handleToggleLang}
        onOpenShareQr={() => setShareQrOpen(true)}
        onOpenAdminGate={handleOpenAdminGate}
        isAdminActive={isAdminAuthenticated}
      />

      <main>
        <TopFilmstrip
          photos={filmstripPhotos}
          visible={filmstripVisible}
          lang={lang}
        />

        <HeroSection
          profile={activeProfile}
          lang={lang}
          onToggleLang={handleToggleLang}
          onOpenShareQr={() => setShareQrOpen(true)}
          onOpenContactTab={handleJumpToContact}
          onNotify={notify}
        />

        {localizedBundle && (
          <BentoGrid
            lang={lang}
            profile={activeProfile}
            settings={activeSettings}
            education={localizedBundle.education}
            achievements={localizedBundle.achievements}
            projects={localizedBundle.projects}
            moments={localizedBundle.moments}
            lifestyleItems={localizedBundle.lifestyleItems}
            onSelectWidget={(key) => setActiveWidget(key)}
          />
        )}

        <ContactSection
          profile={activeProfile}
          lang={lang}
          activeTab={contactTab}
          onTabChange={setContactTab}
          onNotify={notify}
        />
      </main>

      <footer className="border-t border-stone-200/80 dark:border-stone-800/80 py-8 mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <span>
            © {new Date().getFullYear()} {activeProfile.brandName}. {t.app.allRightsReserved}
          </span>
          <div className="flex items-center gap-5">
            <a href="#overview" className="hover:text-stone-900 dark:hover:text-white">
              {t.nav.overview}
            </a>
            <a href="#portfolio" className="hover:text-stone-900 dark:hover:text-white">
              {t.nav.portfolio}
            </a>
            <a href="#contact" className="hover:text-stone-900 dark:hover:text-white">
              {t.nav.contact}
            </a>
          </div>
        </div>
      </footer>

      {localizedBundle && (
        <WidgetModal
          activeKey={activeWidget}
          lang={lang}
          profile={activeProfile}
          education={localizedBundle.education}
          achievements={localizedBundle.achievements}
          projects={localizedBundle.projects}
          moments={localizedBundle.moments}
          lifestyleItems={localizedBundle.lifestyleItems}
          onClose={() => setActiveWidget(null)}
        />
      )}

      <ShareQrModal
        open={shareQrOpen}
        lang={lang}
        profile={activeProfile}
        onClose={() => setShareQrOpen(false)}
        onNotify={notify}
      />

      <AdminPinModal
        open={pinModalOpen}
        lang={lang}
        firebaseUser={firebaseUser}
        pinToken={pinToken}
        onPinVerified={(token) => setPinToken(token)}
        onEnterDashboard={() => {
          setPinModalOpen(false);
          setAdminDashboardOpen(true);
        }}
        onClose={() => setPinModalOpen(false)}
      />

      {adminDashboardOpen && isAdminAuthenticated && bundle && pinToken && (
        <AdminDashboard
          bundle={bundle}
          lang={lang}
          pinToken={pinToken}
          filmstripPhotos={filmstripPhotos}
          filmstripVisible={filmstripVisible}
          onUpdateFilmstripPhotos={handleUpdateFilmstripPhotos}
          onToggleFilmstripVisibility={handleToggleFilmstripVisibility}
          onLivePreviewChange={(draftProf, draftSett) => {
            setPreviewProfile(draftProf);
            setPreviewSettings(draftSett);
          }}
          onRefresh={loadPortfolio}
          onClose={() => {
            setAdminDashboardOpen(false);
            setPreviewProfile(null);
            setPreviewSettings(null);
          }}
          onNotify={notify}
          onPinRotated={(newToken) => setPinToken(newToken)}
        />
      )}

      <ToastStack
        toasts={toasts}
        onDismiss={(id) => setToasts((prev) => prev.filter((t) => t.id !== id))}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioShell />
    </ErrorBoundary>
  );
}
