import { Check, Copy, QrCode, Share2, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, PortfolioProfile } from '../types/portfolio';

export const ShareQrModal: React.FC<{
  open: boolean;
  lang: Language;
  profile: PortfolioProfile;
  onClose: () => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}> = ({ open, lang, profile, onClose, onNotify }) => {
  const t = TRANSLATIONS[lang];
  const [copied, setCopied] = React.useState(false);

  if (!open) return null;

  const url = typeof window !== 'undefined' ? window.location.href : '';

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onNotify('success', t.hero.linkCopied);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('error', t.hero.copyFailed);
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.brandName,
          text: profile.tagline,
          url,
        });
      } catch {
        // cancelled
      }
    } else {
      await copyUrl();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="fixed inset-0" aria-hidden="true" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.shareQr}
        className="relative z-10 w-full max-w-sm thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-stone-900 dark:text-white font-semibold">
            <QrCode className="w-5 h-5 text-orange-600" />
            <span>{t.nav.shareQr}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col items-center p-5 rounded-2xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
          <div className="p-3 bg-white rounded-xl shadow-xs">
            <QRCodeSVG value={url || 'https://example.com'} size={184} fgColor="#1C1917" />
          </div>
          <p className="mt-3 text-sm font-semibold text-stone-900 dark:text-stone-100">
            {profile.brandName}
          </p>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5 text-center break-all line-clamp-2">
            {url}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={copyUrl}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:bg-stone-50 dark:hover:bg-stone-900 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{t.hero.copyLink}</span>
          </button>
          <button
            type="button"
            onClick={nativeShare}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>{t.hero.shareProfile}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
