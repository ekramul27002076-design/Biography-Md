import { signOut } from 'firebase/auth';
import {
  CalendarClock,
  Download,
  Eye,
  Film,
  FileUp,
  Inbox,
  KeyRound,
  LayoutGrid,
  LogOut,
  Palette,
  RefreshCw,
  Save,
  Shield,
  Trash2,
  Upload,
  UserCog,
  X,
} from 'lucide-react';
import React from 'react';
import { LIFESTYLE_WIDGET_ORDER, MAIN_WIDGET_ORDER, TRANSLATIONS } from '../i18n/translations';
import { auth } from '../lib/firebase';
import { isValidHexColor } from '../lib/security';
import {
  buildJsonBackup,
  clearDemoEntriesFromFirestore,
  deleteAdminAppointment,
  deleteAdminMessage,
  deleteStorageAsset,
  fetchAdminAppointments,
  fetchAdminMessages,
  restoreBackupToFirestore,
  saveProfileToCloud,
  saveWidgetSettingsToCloud,
  seedDemoDataToFirestore,
  updateAppointmentStatus,
  updateMessageStatus,
  uploadPortfolioMedia,
  validateBackupJson,
  type PublicPortfolioBundle,
} from '../services/portfolioService';
import type {
  AppointmentRequest,
  AppointmentStatus,
  ContactMessage,
  FilmstripPhoto,
  Language,
  MessageStatus,
  PortfolioProfile,
  ThemePreset,
  WidgetSettings,
} from '../types/portfolio';
import { AdminCollectionsTab } from './AdminCollectionsTab';
import { AdminFilmstripTab } from './AdminFilmstripTab';
import { ConfirmDialog } from './ToastBanner';

type AdminTab = 'profile' | 'contact' | 'visibility' | 'content' | 'filmstrip' | 'inbox' | 'security';

const THEME_PRESETS: { id: ThemePreset; color: string }[] = [
  { id: 'thunder-orange', color: '#FF5C00' },
  { id: 'ember-dark', color: '#FF6B1A' },
  { id: 'warm-ivory', color: '#EA580C' },
  { id: 'solar-slate', color: '#F97316' },
];

interface AdminDashboardProps {
  bundle: PublicPortfolioBundle;
  lang: Language;
  pinToken: string;
  filmstripPhotos: FilmstripPhoto[];
  filmstripVisible: boolean;
  onUpdateFilmstripPhotos: (nextPhotos: FilmstripPhoto[]) => void;
  onToggleFilmstripVisibility: (nextVisible: boolean) => void;
  onLivePreviewChange: (draftProfile: PortfolioProfile, draftSettings: WidgetSettings) => void;
  onRefresh: () => Promise<void>;
  onClose: () => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
  onPinRotated: (newToken: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  bundle,
  lang,
  pinToken,
  filmstripPhotos,
  filmstripVisible,
  onUpdateFilmstripPhotos,
  onToggleFilmstripVisibility,
  onLivePreviewChange,
  onRefresh,
  onClose,
  onNotify,
  onPinRotated,
}) => {
  const t = TRANSLATIONS[lang];
  const [tab, setTab] = React.useState<AdminTab>('profile');
  const [draftProfile, setDraftProfile] = React.useState<PortfolioProfile>(bundle.profile);
  const [draftSettings, setDraftSettings] = React.useState<WidgetSettings>(bundle.widgetSettings);
  const [livePreviewEnabled, setLivePreviewEnabled] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);

  // Inbox state
  const [messages, setMessages] = React.useState<ContactMessage[]>([]);
  const [appointments, setAppointments] = React.useState<AppointmentRequest[]>([]);
  const [loadingInbox, setLoadingInbox] = React.useState(false);

  // PIN change state
  const [currentPin, setCurrentPin] = React.useState('');
  const [newPin, setNewPin] = React.useState('');
  const [changingPin, setChangingPin] = React.useState(false);

  // Confirm modal state
  const [confirmState, setConfirmState] = React.useState<{
    open: boolean;
    title: string;
    description: string;
    action: (() => Promise<void>) | null;
  }>({ open: false, title: '', description: '', action: null });

  React.useEffect(() => {
    setDraftProfile(bundle.profile);
    setDraftSettings(bundle.widgetSettings);
  }, [bundle.profile, bundle.widgetSettings]);

  React.useEffect(() => {
    if (livePreviewEnabled) {
      onLivePreviewChange(draftProfile, draftSettings);
    }
  }, [livePreviewEnabled, draftProfile, draftSettings, onLivePreviewChange]);

  const loadInbox = React.useCallback(async () => {
    setLoadingInbox(true);
    try {
      const [msgs, apts] = await Promise.all([fetchAdminMessages(), fetchAdminAppointments()]);
      setMessages(msgs);
      setAppointments(apts);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.inboxLoadFailed);
    } finally {
      setLoadingInbox(false);
    }
  }, [onNotify, t.admin.inboxLoadFailed]);

  React.useEffect(() => {
    if (tab === 'inbox') {
      loadInbox();
    }
  }, [tab, loadInbox]);

  const handleSaveProfileAndSettings = async () => {
    setSaving(true);
    try {
      await Promise.all([
        saveProfileToCloud({ ...draftProfile, isDemo: false }),
        saveWidgetSettingsToCloud(draftSettings),
      ]);
      await onRefresh();
      onNotify('success', t.admin.savedToast);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const handleCancelDraft = () => {
    setDraftProfile(bundle.profile);
    setDraftSettings(bundle.widgetSettings);
    setLivePreviewEnabled(false);
    onLivePreviewChange(bundle.profile, bundle.widgetSettings);
    onNotify('info', t.admin.draftDiscarded);
  };

  const handlePhotoUpload = async (file: File) => {
    setUploading(true);
    try {
      const res = await uploadPortfolioMedia(file, 'images', 'image', draftProfile.profilePhotoPath);
      setDraftProfile((prev) => ({
        ...prev,
        profilePhotoUrl: res.url,
        profilePhotoPath: res.storagePath,
      }));
      onNotify('success', res.compressionInfo || t.admin.photoUploaded);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.photoUploadFailed);
    } finally {
      setUploading(false);
    }
  };

  const handleCvUpload = async (file: File) => {
    setUploading(true);
    try {
      const res = await uploadPortfolioMedia(file, 'cv', 'pdf', draftProfile.cvStoragePath);
      setDraftProfile((prev) => ({
        ...prev,
        cvUrl: res.url,
        cvStoragePath: res.storagePath,
        cvFileName: file.name,
      }));
      onNotify('success', t.admin.cvUploaded);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.cvUploadFailed);
    } finally {
      setUploading(false);
    }
  };

  const handleExportBackup = () => {
    const json = buildJsonBackup(bundle);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onNotify('success', t.admin.backupExported);
  };

  const handleImportBackup = async (file: File) => {
    try {
      const text = await file.text();
      const validated = validateBackupJson(text);
      setConfirmState({
        open: true,
        title: t.admin.restoreTitle,
        description: `${validated.exportedAt} (${validated.education.length} ${t.admin.collections.tabEducation}, ${validated.projects.length} ${t.admin.collections.tabProjects}, ${validated.lifestyleItems.length} ${t.admin.collections.tabLifestyle})`,
        action: async () => {
          await restoreBackupToFirestore(validated);
          await onRefresh();
          onNotify('success', t.admin.restoreSuccess);
        },
      });
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.invalidBackup);
    }
  };

  const handleChangePin = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) {
      onNotify('error', t.admin.firebaseAuthRequired);
      return;
    }
    setChangingPin(true);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch('/api/pin/change', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ currentPin, newPin, pinToken }),
      });
      const data = (await res.json()) as { updated?: boolean; pinToken?: string; error?: string };
      if (!res.ok || !data.updated || !data.pinToken) {
        onNotify('error', data.error || t.admin.pinUpdateFailed);
        return;
      }
      setCurrentPin('');
      setNewPin('');
      onPinRotated(data.pinToken);
      onNotify('success', t.admin.pinUpdated);
    } catch {
      onNotify('error', t.admin.pinNetworkError);
    } finally {
      setChangingPin(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    onClose();
    onNotify('info', t.admin.signedOutToast);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-100/95 dark:bg-stone-950/95 backdrop-blur-md overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Top Admin Control Bar */}
        <div className="thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-4 sm:p-5 mb-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <div className="text-xs font-medium text-orange-600">{t.admin.consoleBadge}</div>
            <h2 className="text-xl font-bold text-stone-950 dark:text-white">
              {draftProfile.brandName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLivePreviewEnabled((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                livePreviewEnabled
                  ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                  : 'border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{livePreviewEnabled ? t.admin.livePreviewOn : t.admin.livePreview}</span>
            </button>

            <button
              type="button"
              onClick={handleCancelDraft}
              className="px-3.5 py-2 rounded-xl text-xs font-medium border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              {t.common.cancel}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={handleSaveProfileAndSettings}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white thunder-gradient-bg hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? t.admin.saving : t.admin.saveChanges}</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-red-600 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t.admin.logout}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1.5 thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl mb-6">
          {(
            [
              ['profile', t.admin.tabProfile, UserCog],
              ['contact', t.admin.tabContact, Palette],
              ['visibility', t.admin.tabVisibility, LayoutGrid],
              ['content', t.admin.tabContent, FileUp],
              ['filmstrip', t.filmstrip.adminTab, Film],
              ['inbox', t.admin.tabInbox, Inbox],
              ['security', t.admin.tabSecurity, Shield],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === id
                  ? 'thunder-gradient-bg text-white'
                  : 'text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <div className="thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 sm:p-8 shadow-xs">
          {/* 1. PROFILE & PERSONAL INFO */}
          {tab === 'profile' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white thunder-gradient-bg cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? t.admin.uploading : t.admin.uploadPhotoBtn}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handlePhotoUpload(f);
                    }}
                  />
                </label>

                {draftProfile.profilePhotoUrl && (
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteStorageAsset(draftProfile.profilePhotoPath);
                      setDraftProfile((p) => ({ ...p, profilePhotoUrl: '', profilePhotoPath: '' }));
                      onNotify('info', t.admin.photoCleared);
                    }}
                    className="px-3 py-2 rounded-xl text-xs text-red-600 border border-red-200 hover:bg-red-50 cursor-pointer"
                  >
                    {t.admin.removePhotoBtn}
                  </button>
                )}

                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border border-stone-300 dark:border-stone-700 cursor-pointer">
                  <FileUp className="w-4 h-4 text-orange-600" />
                  <span>{t.admin.uploadCvBtn}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleCvUpload(f);
                    }}
                  />
                </label>
                {draftProfile.cvFileName && (
                  <span className="text-xs font-mono-tabular text-stone-500">
                    CV: {draftProfile.cvFileName}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.brandName}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.brandName}
                    onChange={(e) => setDraftProfile({ ...draftProfile, brandName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.fullName}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.fullName}
                    onChange={(e) => setDraftProfile({ ...draftProfile, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.nickname}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.nickname}
                    onChange={(e) => setDraftProfile({ ...draftProfile, nickname: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.sex}
                  </label>
                  <select
                    value={draftProfile.sex}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, sex: e.target.value as PortfolioProfile['sex'] })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  >
                    <option value="Male">{t.personal.sexValues.Male}</option>
                    <option value="Female">{t.personal.sexValues.Female}</option>
                    <option value="Other">{t.personal.sexValues.Other}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.birthday}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.birthday}
                    onChange={(e) => setDraftProfile({ ...draftProfile, birthday: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.bloodGroup}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.bloodGroup}
                    onChange={(e) => setDraftProfile({ ...draftProfile, bloodGroup: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.fatherName}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.fatherName}
                    onChange={(e) => setDraftProfile({ ...draftProfile, fatherName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.motherName}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.motherName}
                    onChange={(e) => setDraftProfile({ ...draftProfile, motherName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.siblings}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.siblings}
                    onChange={(e) => setDraftProfile({ ...draftProfile, siblings: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.presentAddress}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.presentAddress}
                    onChange={(e) => setDraftProfile({ ...draftProfile, presentAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.personal.permanentAddress}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.permanentAddress}
                    onChange={(e) => setDraftProfile({ ...draftProfile, permanentAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">
                  {t.admin.tagline}
                </label>
                <input
                  type="text"
                  value={draftProfile.tagline}
                  onChange={(e) => setDraftProfile({ ...draftProfile, tagline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">
                  {t.admin.statusesLabel}
                </label>
                <textarea
                  rows={3}
                  value={(draftProfile.statuses || []).join('\n')}
                  onChange={(e) =>
                    setDraftProfile({
                      ...draftProfile,
                      statuses: e.target.value.split('\n').slice(0, 5),
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-500 mb-1">
                  {t.admin.shortBio}
                </label>
                <textarea
                  rows={3}
                  value={draftProfile.shortBio}
                  onChange={(e) => setDraftProfile({ ...draftProfile, shortBio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                />
              </div>
            </div>
          )}

          {/* 2. CONTACT & THEME */}
          {tab === 'contact' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.phoneLabel}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.phone}
                    onChange={(e) => setDraftProfile({ ...draftProfile, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.whatsappLabel}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.whatsapp}
                    onChange={(e) => setDraftProfile({ ...draftProfile, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.publicEmailLabel}
                  </label>
                  <input
                    type="email"
                    value={draftProfile.publicEmail}
                    onChange={(e) => setDraftProfile({ ...draftProfile, publicEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.facebookLabel}
                  </label>
                  <input
                    type="url"
                    value={draftProfile.facebookUrl}
                    onChange={(e) => setDraftProfile({ ...draftProfile, facebookUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.instagramLabel}
                  </label>
                  <input
                    type="url"
                    value={draftProfile.instagramUrl}
                    onChange={(e) => setDraftProfile({ ...draftProfile, instagramUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-500 mb-1">
                    {t.admin.slotNoteLabel}
                  </label>
                  <input
                    type="text"
                    value={draftProfile.appointmentSlotNote}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, appointmentSlotNote: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm"
                  />
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm font-medium text-stone-800 dark:text-stone-200">
                <input
                  type="checkbox"
                  checked={draftProfile.appointmentEnabled}
                  onChange={(e) =>
                    setDraftProfile({ ...draftProfile, appointmentEnabled: e.target.checked })
                  }
                />
                <span>{t.admin.enableAppointments}</span>
              </label>

              <div className="pt-6 border-t border-stone-200 dark:border-stone-800 space-y-4">
                <h3 className="text-base font-bold text-stone-950 dark:text-white">
                  {t.admin.themePresetsTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const presetText = t.admin.themePresets[preset.id];
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() =>
                          setDraftProfile({
                            ...draftProfile,
                            themePreset: preset.id,
                            accentColor: preset.color,
                          })
                        }
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          draftProfile.themePreset === preset.id
                            ? 'border-orange-600 bg-orange-50/70 dark:bg-orange-950/30'
                            : 'border-stone-200 dark:border-stone-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: preset.color }}
                          />
                          <span className="text-sm font-semibold text-stone-900 dark:text-white">
                            {presetText.label}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500">{presetText.desc}</p>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <label className="text-xs font-medium text-stone-600 dark:text-stone-400">
                    {t.admin.customAccentLabel}
                  </label>
                  <input
                    type="color"
                    value={isValidHexColor(draftProfile.accentColor) ? draftProfile.accentColor : '#FF5C00'}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, accentColor: e.target.value })
                    }
                    className="w-10 h-9 rounded border border-stone-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    maxLength={7}
                    value={draftProfile.accentColor}
                    onChange={(e) =>
                      setDraftProfile({ ...draftProfile, accentColor: e.target.value })
                    }
                    className="w-28 px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-xs font-mono-tabular"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. WIDGET VISIBILITY */}
          {tab === 'visibility' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-stone-900 dark:text-white mb-3">
                  {t.admin.coreWidgetsTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <label className="flex items-center justify-between p-3.5 rounded-xl border border-amber-300/80 dark:border-amber-800/70 bg-amber-50/40 dark:bg-amber-950/20 cursor-pointer">
                    <span className="text-sm font-medium text-stone-800 dark:text-stone-200">
                      {t.filmstrip.showOnPublic}
                    </span>
                    <input
                      type="checkbox"
                      checked={filmstripVisible}
                      onChange={(e) => {
                        onToggleFilmstripVisibility(e.target.checked);
                        onNotify('info', t.filmstrip.visibilityUpdated);
                      }}
                    />
                  </label>
                  {MAIN_WIDGET_ORDER.map((key) => (
                    <label
                      key={key}
                      className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 cursor-pointer"
                    >
                      <span className="text-sm font-medium text-stone-800 dark:text-stone-200">
                        {t.widgets[key].title}
                      </span>
                      <input
                        type="checkbox"
                        checked={draftSettings[key]}
                        onChange={(e) =>
                          setDraftSettings({ ...draftSettings, [key]: e.target.checked })
                        }
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
                <h3 className="text-sm font-bold text-stone-900 dark:text-white mb-3">
                  {t.admin.lifestyleWidgetsTitle}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {LIFESTYLE_WIDGET_ORDER.map((key) => (
                    <label
                      key={key}
                      className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 dark:border-stone-800 cursor-pointer"
                    >
                      <span className="text-sm font-medium text-stone-800 dark:text-stone-200">
                        {t.widgets[key].title}
                      </span>
                      <input
                        type="checkbox"
                        checked={draftSettings[key]}
                        onChange={(e) =>
                          setDraftSettings({ ...draftSettings, [key]: e.target.checked })
                        }
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. CONTENT & MEDIA */}
          {tab === 'content' && (
            <AdminCollectionsTab
              lang={lang}
              education={bundle.education}
              achievements={bundle.achievements}
              projects={bundle.projects}
              moments={bundle.moments}
              lifestyleItems={bundle.lifestyleItems}
              onRefresh={onRefresh}
              onNotify={onNotify}
              onRequestConfirm={(title, description, action) =>
                setConfirmState({ open: true, title, description, action })
              }
            />
          )}

          {/* 4B. TOP FILMSTRIP (10-12 PHOTOS, localStorage) */}
          {tab === 'filmstrip' && (
            <AdminFilmstripTab
              lang={lang}
              photos={filmstripPhotos}
              visible={filmstripVisible}
              onUpdatePhotos={onUpdateFilmstripPhotos}
              onToggleVisibility={onToggleFilmstripVisibility}
              onNotify={onNotify}
              onRequestConfirm={(title, description, action) =>
                setConfirmState({ open: true, title, description, action })
              }
            />
          )}

          {/* 5. INBOX */}
          {tab === 'inbox' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-stone-950 dark:text-white">
                  {t.admin.inboxTitle}
                </h3>
                <button
                  type="button"
                  onClick={loadInbox}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-stone-200 dark:border-stone-700 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{t.admin.refresh}</span>
                </button>
              </div>

              {loadingInbox ? (
                <p className="text-sm text-stone-500">{t.admin.loadingInbox}</p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Appointments */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-white">
                      <CalendarClock className="w-4 h-4 text-orange-600" />
                      <span>
                        {t.admin.appointmentsCount} ({appointments.length})
                      </span>
                    </div>
                    {appointments.length === 0 ? (
                      <p className="text-xs text-stone-500">{t.admin.noAppointments}</p>
                    ) : (
                      appointments.map((apt) => (
                        <div
                          key={apt.id}
                          className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-semibold text-stone-900 dark:text-white">
                                {apt.subject}
                              </div>
                              <div className="text-xs text-stone-500">
                                {apt.name} · {apt.contact}
                              </div>
                              <div className="text-xs font-mono-tabular text-orange-600 mt-0.5">
                                {apt.date} {t.admin.atTimeWord} {apt.time}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmState({
                                  open: true,
                                  title: t.admin.deleteAppointmentTitle,
                                  description: `${t.admin.deleteAppointmentConfirm} ${apt.name}?`,
                                  action: async () => {
                                    await deleteAdminAppointment(apt.id);
                                    await loadInbox();
                                    onNotify('success', t.admin.appointmentDeleted);
                                  },
                                })
                              }
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <select
                            value={apt.status}
                            onChange={async (e) => {
                              await updateAppointmentStatus(
                                apt.id,
                                e.target.value as AppointmentStatus
                              );
                              await loadInbox();
                              onNotify('success', t.admin.appointmentUpdated);
                            }}
                            className="px-2.5 py-1 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-xs"
                          >
                            <option value="pending">{t.admin.statusLabels.pending}</option>
                            <option value="confirmed">{t.admin.statusLabels.confirmed}</option>
                            <option value="completed">{t.admin.statusLabels.completed}</option>
                            <option value="cancelled">{t.admin.statusLabels.cancelled}</option>
                          </select>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Messages */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-white">
                      <Inbox className="w-4 h-4 text-orange-600" />
                      <span>
                        {t.admin.messagesCount} ({messages.length})
                      </span>
                    </div>
                    {messages.length === 0 ? (
                      <p className="text-xs text-stone-500">{t.admin.noMessages}</p>
                    ) : (
                      messages.map((msg) => (
                        <div
                          key={msg.id}
                          className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-sm font-semibold text-stone-900 dark:text-white">
                                {msg.name}
                              </div>
                              <div className="text-xs text-stone-500">{msg.contact}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmState({
                                  open: true,
                                  title: t.admin.deleteMessageTitle,
                                  description: `${t.admin.deleteMessageConfirm} ${msg.name}?`,
                                  action: async () => {
                                    await deleteAdminMessage(msg.id);
                                    await loadInbox();
                                    onNotify('success', t.admin.messageDeleted);
                                  },
                                })
                              }
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                            {msg.message}
                          </p>
                          <select
                            value={msg.status}
                            onChange={async (e) => {
                              await updateMessageStatus(msg.id, e.target.value as MessageStatus);
                              await loadInbox();
                              onNotify('success', t.admin.messageUpdated);
                            }}
                            className="px-2.5 py-1 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-xs"
                          >
                            <option value="new">{t.admin.statusLabels.new}</option>
                            <option value="read">{t.admin.statusLabels.read}</option>
                            <option value="replied">{t.admin.statusLabels.replied}</option>
                            <option value="archived">{t.admin.statusLabels.archived}</option>
                          </select>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 6. SECURITY, PIN, DEMO & BACKUP */}
          {tab === 'security' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <form onSubmit={handleChangePin} className="space-y-4">
                <div className="flex items-center gap-2 text-base font-bold text-stone-950 dark:text-white">
                  <KeyRound className="w-4 h-4 text-orange-600" />
                  <span>{t.admin.changePinTitle}</span>
                </div>
                <p className="text-xs text-stone-500 leading-relaxed">{t.admin.changePinDesc}</p>
                <input
                  type="password"
                  required
                  minLength={4}
                  maxLength={12}
                  placeholder={t.admin.currentPinPlaceholder}
                  value={currentPin}
                  onChange={(e) => setCurrentPin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-mono-tabular"
                />
                <input
                  type="password"
                  required
                  minLength={4}
                  maxLength={12}
                  placeholder={t.admin.newPinPlaceholder}
                  value={newPin}
                  onChange={(e) => setNewPin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-950 text-sm font-mono-tabular"
                />
                <button
                  type="submit"
                  disabled={changingPin}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-white thunder-gradient-bg cursor-pointer"
                >
                  {changingPin ? t.admin.updatingPin : t.admin.updatePinBtn}
                </button>
              </form>

              <div className="space-y-6">
                <div className="space-y-3">
                  <h3 className="text-base font-bold text-stone-950 dark:text-white">
                    {t.admin.backupTitle}
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleExportBackup}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border border-stone-300 dark:border-stone-700 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-orange-600" />
                      <span>{t.admin.exportBackup}</span>
                    </button>

                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white thunder-gradient-bg cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>{t.admin.importBackup}</span>
                      <input
                        type="file"
                        accept="application/json"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleImportBackup(f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-200 dark:border-stone-800 space-y-3">
                  <h3 className="text-base font-bold text-stone-950 dark:text-white">
                    {t.admin.demoTitle}
                  </h3>
                  <p className="text-xs text-stone-500">{t.admin.demoDesc}</p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmState({
                          open: true,
                          title: t.admin.syncDemoTitle,
                          description: t.admin.syncDemoDesc,
                          action: async () => {
                            await seedDemoDataToFirestore();
                            await onRefresh();
                            onNotify('success', t.admin.syncDemoSuccess);
                          },
                        })
                      }
                      className="px-4 py-2 rounded-xl text-xs font-medium border border-stone-300 dark:border-stone-700 cursor-pointer"
                    >
                      {t.admin.syncDemoBtn}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setConfirmState({
                          open: true,
                          title: t.admin.clearDemoTitle,
                          description: t.admin.clearDemoDesc,
                          action: async () => {
                            await clearDemoEntriesFromFirestore(bundle);
                            await onRefresh();
                            onNotify('success', t.admin.clearDemoSuccess);
                          },
                        })
                      }
                      className="px-4 py-2 rounded-xl text-xs font-medium text-red-600 border border-red-200 dark:border-red-900 cursor-pointer"
                    >
                      {t.admin.clearDemoBtn}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        description={confirmState.description}
        confirmLabel={t.common.confirmDelete}
        cancelLabel={t.common.cancel}
        onCancel={() => setConfirmState({ open: false, title: '', description: '', action: null })}
        onConfirm={async () => {
          const fn = confirmState.action;
          setConfirmState({ open: false, title: '', description: '', action: null });
          if (fn) {
            try {
              await fn();
            } catch (err) {
              onNotify('error', err instanceof Error ? err.message : t.admin.actionFailed);
            }
          }
        }}
      />
    </div>
  );
};
