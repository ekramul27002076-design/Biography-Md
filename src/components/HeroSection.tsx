import {
  ArrowUpRight,
  CalendarClock,
  Check,
  Copy,
  MessageSquare,
  Phone,
  QrCode,
  Share2,
  UserPlus,
  Zap,
} from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { downloadVCard, sanitizeSafeUrl } from '../lib/security';
import type { Language, PortfolioProfile } from '../types/portfolio';
import { MalePortraitAvatar } from './MalePortraitAvatar';

interface HeroSectionProps {
  profile: PortfolioProfile;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  onOpenShareQr: () => void;
  onOpenContactTab: (tab: 'appointment' | 'message') => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  lang,
  onToggleLang,
  onOpenShareQr,
  onOpenContactTab,
  onNotify,
}) => {
  const t = TRANSLATIONS[lang];
  const [statusIdx, setStatusIdx] = React.useState(profile.activeStatusIndex || 0);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    setStatusIdx(profile.activeStatusIndex || 0);
  }, [profile.activeStatusIndex]);

  const statuses = profile.statuses && profile.statuses.length > 0
    ? profile.statuses
    : [t.hero.defaultStatus];
  const currentStatus = statuses[statusIdx % statuses.length];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      onNotify('success', t.hero.linkCopied);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('error', t.hero.copyFailed);
    }
  };

  const handleShareProfile = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.brandName,
          text: profile.tagline || profile.shortBio,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or unsupported; fallback to QR modal
      }
    }
    onOpenShareQr();
  };

  const handleSaveVcf = () => {
    downloadVCard(profile, window.location.href);
    onNotify('success', t.hero.vcfDownloaded);
  };

  const safeTel = profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, '')}` : '';
  const safeWhatsapp = profile.whatsapp
    ? sanitizeSafeUrl(`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`)
    : '';

  return (
    <section id="overview" className="pt-6 sm:pt-10 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Toolbar Strip above Hero */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="text-xs text-stone-500 dark:text-stone-400 flex items-center gap-2">
            {profile.isDemo ? (
              <span>{t.hero.demoBanner}</span>
            ) : (
              <span>{profile.tagline}</span>
            )}
          </div>

          <div className="flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-900 rounded-lg border border-stone-200/70 dark:border-stone-800">
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'bn'
                  ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-white shadow-xs'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>

        {/* Split Bento Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Primary Bio Bento Card */}
          <div className="lg:col-span-8 thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-[0_2px_16px_rgba(245,158,11,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6 mb-6">
                <MalePortraitAvatar
                  name={profile.fullName}
                  photoUrl={profile.profilePhotoUrl}
                  sizeClass="w-24 h-24 sm:w-28 sm:h-28"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-orange-600 dark:text-orange-400 mb-1.5">
                    <Zap className="w-3.5 h-3.5 shrink-0" />
                    <span>{t.hero.liveStatus}</span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => setStatusIdx((prev) => (prev + 1) % statuses.length)}
                      className="text-left text-stone-700 dark:text-stone-200 hover:text-orange-600 dark:hover:text-orange-400 underline decoration-dotted underline-offset-4 cursor-pointer"
                      title={t.hero.cycleStatusHint}
                    >
                      {currentStatus}
                    </button>
                  </div>

                  <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-950 dark:text-white leading-tight">
                    {profile.fullName}
                  </h1>

                  <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-300">
                    {profile.tagline}
                  </p>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-500 dark:text-stone-400">
                    <span>{t.personal.sexValues[profile.sex]}</span>
                    {profile.nickname && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{profile.nickname}</span>
                      </>
                    )}
                    {profile.presentAddress && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="truncate max-w-[260px]">{profile.presentAddress}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <p className="text-[15px] sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
                {profile.shortBio}
              </p>
            </div>

            {/* Action Buttons Row */}
            <div className="mt-7 pt-6 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleSaveVcf}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <UserPlus className="w-4 h-4" />
                <span>{t.hero.saveContact}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-100 hover:bg-stone-200/80 dark:hover:bg-stone-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? t.hero.linkCopied : t.hero.copyLink}</span>
              </button>

              <button
                type="button"
                onClick={handleShareProfile}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <Share2 className="w-4 h-4" />
                <span>{t.hero.shareProfile}</span>
              </button>

              <button
                type="button"
                onClick={onOpenShareQr}
                aria-label={t.hero.openQrAria}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
              >
                <QrCode className="w-4 h-4 text-orange-600" />
                <span>QR</span>
              </button>
            </div>
          </div>

          {/* Right Thunder Orange Clean Gradient Card */}
          <div className="lg:col-span-4 thunder-gradient-bg text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-sm">
            <div>
              <div className="text-xs font-medium text-orange-100 tracking-wide mb-2">
                {profile.brandName}
              </div>
              <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold leading-snug">
                {t.hero.connectHeadline}
              </h2>
              <p className="mt-2.5 text-sm text-orange-50/90 leading-relaxed">
                {profile.appointmentSlotNote || t.hero.connectFallbackNote}
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenContactTab('appointment')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white text-stone-950 font-semibold text-sm hover:bg-orange-50 transition-colors cursor-pointer min-h-[44px]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <CalendarClock className="w-4 h-4 text-orange-600" />
                  <span>{t.hero.bookAppointment}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-stone-500" />
              </button>

              <button
                type="button"
                onClick={() => onOpenContactTab('message')}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-black/18 hover:bg-black/25 text-white font-medium text-sm transition-colors cursor-pointer min-h-[44px]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.hero.sendMessage}</span>
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-80" />
              </button>

              <div className="pt-2 flex items-center gap-2">
                {safeTel && (
                  <a
                    href={safeTel}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium text-white transition-colors min-h-[40px]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t.contact.callNow}</span>
                  </a>
                )}
                {safeWhatsapp && (
                  <a
                    href={safeWhatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium text-white transition-colors min-h-[40px]"
                  >
                    <span>{t.contact.whatsapp}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
