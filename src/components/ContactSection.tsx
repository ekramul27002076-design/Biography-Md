import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  Instagram,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { sanitizeSafeUrl } from '../lib/security';
import { submitPublicAppointment, submitPublicMessage } from '../services/portfolioService';
import { FIELD_LIMITS, type Language, type PortfolioProfile } from '../types/portfolio';

interface ContactSectionProps {
  profile: PortfolioProfile;
  lang: Language;
  activeTab: 'appointment' | 'message';
  onTabChange: (tab: 'appointment' | 'message') => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  profile,
  lang,
  activeTab,
  onTabChange,
  onNotify,
}) => {
  const t = TRANSLATIONS[lang];

  // Appointment Form state
  const [aptName, setAptName] = React.useState('');
  const [aptContact, setAptContact] = React.useState('');
  const [aptDate, setAptDate] = React.useState('');
  const [aptTime, setAptTime] = React.useState('16:00');
  const [aptSubject, setAptSubject] = React.useState('');
  const [aptHoneypot, setAptHoneypot] = React.useState('');
  const [aptSubmitting, setAptSubmitting] = React.useState(false);
  const [aptDone, setAptDone] = React.useState(false);

  // Message Form state
  const [msgName, setMsgName] = React.useState('');
  const [msgContact, setMsgContact] = React.useState('');
  const [msgBody, setMsgBody] = React.useState('');
  const [msgHoneypot, setMsgHoneypot] = React.useState('');
  const [msgSubmitting, setMsgSubmitting] = React.useState(false);
  const [msgDone, setMsgDone] = React.useState(false);

  const lastSubmitRef = React.useRef<number>(0);

  const checkCooldown = (): boolean => {
    const now = Date.now();
    if (now - lastSubmitRef.current < 10000) {
      onNotify('info', t.contact.cooldownNotice);
      return false;
    }
    return true;
  };

  const handleAppointmentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (aptHoneypot) return; // Spam bot trap
    if (!profile.appointmentEnabled) return;
    if (!checkCooldown()) return;

    if (
      aptName.trim().length < FIELD_LIMITS.messageName.min ||
      aptContact.trim().length < FIELD_LIMITS.messageContact.min ||
      !/^\d{4}-\d{2}-\d{2}$/.test(aptDate) ||
      aptSubject.trim().length < FIELD_LIMITS.appointmentSubject.min
    ) {
      onNotify('error', t.contact.aptValidationError);
      return;
    }

    setAptSubmitting(true);
    try {
      await submitPublicAppointment({
        name: aptName,
        contact: aptContact,
        date: aptDate,
        time: aptTime,
        subject: aptSubject,
      });
      lastSubmitRef.current = Date.now();
      setAptDone(true);
      setAptName('');
      setAptContact('');
      setAptDate('');
      setAptSubject('');
      onNotify('success', t.contact.appointmentSuccess);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to submit appointment.');
    } finally {
      setAptSubmitting(false);
    }
  };

  const handleMessageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (msgHoneypot) return; // Spam bot trap
    if (!checkCooldown()) return;

    if (
      msgName.trim().length < FIELD_LIMITS.messageName.min ||
      msgContact.trim().length < FIELD_LIMITS.messageContact.min ||
      msgBody.trim().length < FIELD_LIMITS.messageBody.min
    ) {
      onNotify('error', t.contact.msgValidationError);
      return;
    }

    setMsgSubmitting(true);
    try {
      await submitPublicMessage({
        name: msgName,
        contact: msgContact,
        message: msgBody,
      });
      lastSubmitRef.current = Date.now();
      setMsgDone(true);
      setMsgName('');
      setMsgContact('');
      setMsgBody('');
      onNotify('success', t.contact.messageSuccess);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : 'Failed to send message.');
    } finally {
      setMsgSubmitting(false);
    }
  };

  const safeTel = profile.phone ? `tel:${profile.phone.replace(/[^\d+]/g, '')}` : '';
  const safeWhatsapp = profile.whatsapp
    ? sanitizeSafeUrl(`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`)
    : '';
  const safeFacebook = sanitizeSafeUrl(profile.facebookUrl);
  const safeInstagram = sanitizeSafeUrl(profile.instagramUrl);

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <section id="contact" className="py-10 sm:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-white">
            {t.sections.contactTitle}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400">
            {t.sections.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Direct Channels Column */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {safeTel && (
              <a
                href={safeTel}
                className="group thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-5 flex items-center justify-between hover:border-orange-300 dark:hover:border-orange-700 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl thunder-gradient-bg text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-950 dark:text-white">
                      {t.contact.callNow}
                    </div>
                    <div className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400 truncate">
                      {profile.phone}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 shrink-0" />
              </a>
            )}

            {safeWhatsapp && (
              <a
                href={safeWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-5 flex items-center justify-between hover:border-orange-300 dark:hover:border-orange-700 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-950 dark:text-white">
                      {t.contact.whatsapp}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {t.contact.instantChat}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 shrink-0" />
              </a>
            )}

            {safeFacebook && (
              <a
                href={safeFacebook}
                target="_blank"
                rel="noopener noreferrer"
                className="group thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-5 flex items-center justify-between hover:border-orange-300 dark:hover:border-orange-700 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-950 dark:text-white">
                      {t.contact.facebook}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {t.contact.socialProfile}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 shrink-0" />
              </a>
            )}

            {safeInstagram && (
              <a
                href={safeInstagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-5 flex items-center justify-between hover:border-orange-300 dark:hover:border-orange-700 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-950 dark:text-white">
                      {t.contact.instagram}
                    </div>
                    <div className="text-xs text-stone-500 dark:text-stone-400 truncate">
                      {t.contact.visualUpdates}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 shrink-0" />
              </a>
            )}
          </div>

          {/* Interactive Forms Card */}
          <div className="lg:col-span-8 thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
            <div className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-950 rounded-xl border border-stone-200/80 dark:border-stone-800 mb-6">
              <button
                type="button"
                onClick={() => {
                  onTabChange('appointment');
                  setAptDone(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'appointment'
                    ? 'bg-white dark:bg-stone-800 text-stone-950 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                }`}
              >
                <CalendarClock className="w-4 h-4 text-orange-600" />
                <span>{t.contact.appointmentTab}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onTabChange('message');
                  setMsgDone(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'message'
                    ? 'bg-white dark:bg-stone-800 text-stone-950 dark:text-white shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                }`}
              >
                <MessageSquare className="w-4 h-4 text-orange-600" />
                <span>{t.contact.messageTab}</span>
              </button>
            </div>

            {activeTab === 'appointment' ? (
              !profile.appointmentEnabled ? (
                <div className="p-5 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 text-sm text-stone-600 dark:text-stone-300">
                  {t.contact.appointmentsDisabled}
                </div>
              ) : aptDone ? (
                <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200 space-y-3">
                  <div className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>{t.contact.appointmentSuccess}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAptDone(false)}
                    className="text-xs font-medium underline cursor-pointer"
                  >
                    {t.contact.submitAnotherApt}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAppointmentSubmit} className="space-y-4">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={aptHoneypot}
                    onChange={(e) => setAptHoneypot(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                        {t.contact.yourName}
                      </label>
                      <input
                        type="text"
                        required
                        minLength={FIELD_LIMITS.messageName.min}
                        maxLength={FIELD_LIMITS.messageName.max}
                        value={aptName}
                        onChange={(e) => setAptName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                        {t.contact.contactInfo}
                      </label>
                      <input
                        type="text"
                        required
                        minLength={FIELD_LIMITS.messageContact.min}
                        maxLength={FIELD_LIMITS.messageContact.max}
                        placeholder={t.contact.contactPlaceholder}
                        value={aptContact}
                        onChange={(e) => setAptContact(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                        {t.contact.date}
                      </label>
                      <input
                        type="date"
                        required
                        min={todayIso}
                        value={aptDate}
                        onChange={(e) => setAptDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-mono-tabular text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                        {t.contact.time}
                      </label>
                      <input
                        type="time"
                        required
                        value={aptTime}
                        onChange={(e) => setAptTime(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-mono-tabular text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                      {t.contact.subject}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={FIELD_LIMITS.appointmentSubject.min}
                      maxLength={FIELD_LIMITS.appointmentSubject.max}
                      value={aptSubject}
                      onChange={(e) => setAptSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={aptSubmitting}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer min-h-[44px]"
                  >
                    <Send className="w-4 h-4" />
                    <span>{aptSubmitting ? t.contact.submitting : t.contact.submitAppointment}</span>
                  </button>
                </form>
              )
            ) : msgDone ? (
              <div className="p-6 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-900 dark:text-emerald-200 space-y-3">
                <div className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>{t.contact.messageSuccess}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMsgDone(false)}
                  className="text-xs font-medium underline cursor-pointer"
                >
                  {t.contact.sendAnotherMsg}
                </button>
              </div>
            ) : (
              <form onSubmit={handleMessageSubmit} className="space-y-4">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={msgHoneypot}
                  onChange={(e) => setMsgHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                      {t.contact.yourName}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={FIELD_LIMITS.messageName.min}
                      maxLength={FIELD_LIMITS.messageName.max}
                      value={msgName}
                      onChange={(e) => setMsgName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                      {t.contact.contactInfo}
                    </label>
                    <input
                      type="text"
                      required
                      minLength={FIELD_LIMITS.messageContact.min}
                      maxLength={FIELD_LIMITS.messageContact.max}
                      placeholder={t.contact.contactPlaceholder}
                      value={msgContact}
                      onChange={(e) => setMsgContact(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-600 dark:text-stone-400 mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={4}
                    required
                    minLength={FIELD_LIMITS.messageBody.min}
                    maxLength={FIELD_LIMITS.messageBody.max}
                    value={msgBody}
                    onChange={(e) => setMsgBody(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={msgSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white thunder-gradient-bg hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span>{msgSubmitting ? t.contact.submitting : t.contact.submitMessage}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
