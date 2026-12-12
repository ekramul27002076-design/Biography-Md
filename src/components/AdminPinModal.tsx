import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { AlertCircle, KeyRound, Lock, LogOut, ShieldCheck, X } from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { ADMIN_EMAIL, auth, googleProvider, isAuthorizedAdminUser } from '../lib/firebase';
import type { Language } from '../types/portfolio';

interface AdminPinModalProps {
  open: boolean;
  lang: Language;
  firebaseUser: User | null;
  pinToken: string | null;
  onPinVerified: (token: string) => void;
  onEnterDashboard: () => void;
  onClose: () => void;
}

interface PinStatusResponse {
  configured: boolean;
  source: 'env' | 'claimed' | 'unset';
  lockedUntil: number | null;
  remainingAttempts: number;
}

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  open,
  lang,
  firebaseUser,
  pinToken,
  onPinVerified,
  onEnterDashboard,
  onClose,
}) => {
  const t = TRANSLATIONS[lang];
  const [status, setStatus] = React.useState<PinStatusResponse | null>(null);
  const [loadingStatus, setLoadingStatus] = React.useState(false);
  const [pinInput, setPinInput] = React.useState('');
  const [confirmPinInput, setConfirmPinInput] = React.useState('');
  const [errorMsg, setErrorMsg] = React.useState('');
  const [submitting, setSubmitting] = React.useState(false);
  const [nowTick, setNowTick] = React.useState(Date.now());

  const loadPinStatus = React.useCallback(async () => {
    setLoadingStatus(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/pin/status');
      const data = (await res.json()) as PinStatusResponse;
      setStatus(data);
    } catch {
      setErrorMsg(t.admin.pinServiceUnavailable);
    } finally {
      setLoadingStatus(false);
    }
  }, [t.admin.pinServiceUnavailable]);

  React.useEffect(() => {
    if (open) {
      setPinInput('');
      setConfirmPinInput('');
      setErrorMsg('');
      loadPinStatus();
    }
  }, [open, loadPinStatus]);

  React.useEffect(() => {
    if (!status?.lockedUntil) return;
    const timer = setInterval(() => {
      const now = Date.now();
      setNowTick(now);
      if (status.lockedUntil && now >= status.lockedUntil) {
        loadPinStatus();
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [status?.lockedUntil, loadPinStatus]);

  if (!open) return null;

  const isLocked = Boolean(status?.lockedUntil && status.lockedUntil > nowTick);
  const lockoutSeconds = status?.lockedUntil
    ? Math.max(0, Math.ceil((status.lockedUntil - nowTick) / 1000))
    : 0;
  const isAdminAuth = isAuthorizedAdminUser(firebaseUser);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked || submitting) return;
    setErrorMsg('');

    if (status?.source === 'unset' && pinInput !== confirmPinInput) {
      setErrorMsg(t.admin.pinMismatch);
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = status?.source === 'unset' ? '/api/pin/setup' : '/api/pin/verify';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput }),
      });
      const data = (await res.json()) as {
        verified?: boolean;
        pinToken?: string;
        error?: string;
        lockedUntil?: number | null;
        remainingAttempts?: number;
      };

      if (!res.ok || !data.verified || !data.pinToken) {
        setErrorMsg(data.error || t.admin.pinVerifyFailed);
        setStatus((prev) =>
          prev
            ? {
                ...prev,
                lockedUntil: data.lockedUntil ?? prev.lockedUntil,
                remainingAttempts:
                  typeof data.remainingAttempts === 'number'
                    ? data.remainingAttempts
                    : prev.remainingAttempts,
              }
            : prev
        );
        return;
      }

      setPinInput('');
      setConfirmPinInput('');
      onPinVerified(data.pinToken);
    } catch {
      setErrorMsg(t.admin.pinVerifyNetworkError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setSubmitting(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isAuthorizedAdminUser(result.user)) {
        setErrorMsg(`${t.admin.accessDeniedPrefix} ${ADMIN_EMAIL}`);
      } else {
        onEnterDashboard();
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t.admin.googleSignInFailed);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="fixed inset-0" aria-hidden="true" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.admin.gateTitle}
        className="relative z-10 w-full max-w-md thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-stone-200 dark:border-stone-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl thunder-gradient-bg text-white flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-950 dark:text-white">
                {t.admin.gateTitle}
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                {t.admin.gateSubtitle}
              </p>
            </div>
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

        <div className="mt-5">
          {loadingStatus ? (
            <div className="py-8 text-center text-sm text-stone-500">{t.admin.checkingGate}</div>
          ) : !pinToken ? (
            <form onSubmit={handlePinSubmit} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                {status?.source === 'unset' ? t.admin.firstRunNote : t.admin.enterPinNote}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                  {status?.source === 'unset' ? t.admin.createPinLabel : t.admin.enterPinLabel}
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    minLength={4}
                    maxLength={12}
                    autoFocus
                    disabled={isLocked}
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                    placeholder="••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-sm font-mono-tabular text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>

              {status?.source === 'unset' && (
                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                    {t.admin.confirmPinLabel}
                  </label>
                  <input
                    type="password"
                    required
                    minLength={4}
                    maxLength={12}
                    value={confirmPinInput}
                    onChange={(e) => setConfirmPinInput(e.target.value)}
                    placeholder="••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-sm font-mono-tabular text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              )}

              {isLocked && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 font-mono-tabular">
                  {t.admin.lockedOut} {lockoutSeconds}s
                </div>
              )}

              {errorMsg && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <div>{errorMsg}</div>
                    {status && status.configured && !isLocked && (
                      <div className="mt-1 font-mono-tabular">
                        {t.admin.remainingAttempts} {status.remainingAttempts}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || isLocked}
                className="w-full py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 disabled:opacity-50 transition-opacity cursor-pointer min-h-[44px]"
              >
                {submitting
                  ? t.admin.verifying
                  : status?.source === 'unset'
                    ? t.admin.savePinBtn
                    : t.admin.verifyPinBtn}
              </button>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-800 dark:text-emerald-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.admin.pinVerifiedMsg}</span>
              </div>

              {isAdminAuth ? (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-xs text-stone-700 dark:text-stone-300">
                    {t.admin.signedInAs} <span className="font-semibold">{firebaseUser?.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onEnterDashboard}
                    className="w-full py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 cursor-pointer min-h-[44px]"
                  >
                    {t.admin.openDashboard}
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {firebaseUser && !isAdminAuth && (
                    <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 space-y-2">
                      <p>
                        {t.admin.accessDeniedPrefix} <strong>{ADMIN_EMAIL}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => signOut(auth)}
                        className="inline-flex items-center gap-1.5 font-semibold underline cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>{t.admin.signOutSwitch}</span>
                      </button>
                    </div>
                  )}

                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleGoogleLogin}
                    className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer min-h-[44px]"
                  >
                    {submitting ? t.admin.authenticating : t.admin.signInGoogle}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
