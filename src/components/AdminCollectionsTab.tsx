import { Edit3, FileUp, Plus, Trash2 } from 'lucide-react';
import React from 'react';
import { LIFESTYLE_WIDGET_ORDER, TRANSLATIONS } from '../i18n/translations';
import {
  deletePortfolioItem,
  uploadPortfolioMedia,
  upsertAchievementEntry,
  upsertEducationEntry,
  upsertLifestyleEntry,
  upsertMomentEntry,
  upsertProjectEntry,
} from '../services/portfolioService';
import type {
  AchievementEntry,
  EducationEntry,
  Language,
  LifestyleEntry,
  LifestyleWidgetKey,
  MomentEntry,
  ProjectCategory,
  ProjectEntry,
} from '../types/portfolio';

type ContentSection = 'education' | 'achievements' | 'projects' | 'moments' | 'lifestyle';

interface AdminCollectionsTabProps {
  lang: Language;
  education: EducationEntry[];
  achievements: AchievementEntry[];
  projects: ProjectEntry[];
  moments: MomentEntry[];
  lifestyleItems: LifestyleEntry[];
  onRefresh: () => Promise<void>;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
  onRequestConfirm: (title: string, description: string, action: () => Promise<void>) => void;
}

export const AdminCollectionsTab: React.FC<AdminCollectionsTabProps> = ({
  lang,
  education,
  achievements,
  projects,
  moments,
  lifestyleItems,
  onRefresh,
  onNotify,
  onRequestConfirm,
}) => {
  const t = TRANSLATIONS[lang];
  const tc = t.admin.collections;
  const [section, setSection] = React.useState<ContentSection>('education');
  const [selectedLifestyle, setSelectedLifestyle] =
    React.useState<LifestyleWidgetKey>('dreams_goals');
  const [saving, setSaving] = React.useState(false);
  const [uploading, setUploading] = React.useState(false);

  // Education form
  const [eduEditId, setEduEditId] = React.useState<string | null>(null);
  const [eduForm, setEduForm] = React.useState<Omit<EducationEntry, 'id'>>({
    examName: '',
    board: '',
    year: '',
    gpa: '',
    institution: '',
    group: '',
    order: 1,
    isVisible: true,
    isDemo: false,
  });

  // Achievement form
  const [achEditId, setAchEditId] = React.useState<string | null>(null);
  const [achForm, setAchForm] = React.useState<Omit<AchievementEntry, 'id'>>({
    title: '',
    description: '',
    issuer: '',
    year: '',
    imageUrl: '',
    storagePath: '',
    order: 1,
    isVisible: true,
    isDemo: false,
  });

  // Project form
  const [projEditId, setProjEditId] = React.useState<string | null>(null);
  const [projForm, setProjForm] = React.useState<Omit<ProjectEntry, 'id'>>({
    title: '',
    description: '',
    category: 'photos',
    mediaUrl: '',
    thumbnailUrl: '',
    storagePath: '',
    externalLink: '',
    year: '',
    order: 1,
    isVisible: true,
    isDemo: false,
  });

  // Moment form
  const [momEditId, setMomEditId] = React.useState<string | null>(null);
  const [momForm, setMomForm] = React.useState<Omit<MomentEntry, 'id'>>({
    title: '',
    caption: '',
    dateLabel: '',
    location: '',
    imageUrl: '',
    storagePath: '',
    order: 1,
    isVisible: true,
    isDemo: false,
  });

  // Lifestyle form
  const [lifeEditId, setLifeEditId] = React.useState<string | null>(null);
  const [lifeForm, setLifeForm] = React.useState<Omit<LifestyleEntry, 'id'>>({
    widgetKey: 'dreams_goals',
    title: '',
    subtitle: '',
    description: '',
    imageUrl: '',
    storagePath: '',
    colorHex: '#FF5C00',
    order: 1,
    isVisible: true,
    isDemo: false,
  });

  const resetForms = () => {
    setEduEditId(null);
    setEduForm({
      examName: '',
      board: '',
      year: '',
      gpa: '',
      institution: '',
      group: '',
      order: education.length + 1,
      isVisible: true,
      isDemo: false,
    });
    setAchEditId(null);
    setAchForm({
      title: '',
      description: '',
      issuer: '',
      year: '',
      imageUrl: '',
      storagePath: '',
      order: achievements.length + 1,
      isVisible: true,
      isDemo: false,
    });
    setProjEditId(null);
    setProjForm({
      title: '',
      description: '',
      category: 'photos',
      mediaUrl: '',
      thumbnailUrl: '',
      storagePath: '',
      externalLink: '',
      year: '',
      order: projects.length + 1,
      isVisible: true,
      isDemo: false,
    });
    setMomEditId(null);
    setMomForm({
      title: '',
      caption: '',
      dateLabel: '',
      location: '',
      imageUrl: '',
      storagePath: '',
      order: moments.length + 1,
      isVisible: true,
      isDemo: false,
    });
    setLifeEditId(null);
    setLifeForm({
      widgetKey: selectedLifestyle,
      title: '',
      subtitle: '',
      description: '',
      imageUrl: '',
      storagePath: '',
      colorHex: '#FF5C00',
      order: 1,
      isVisible: true,
      isDemo: false,
    });
  };

  const handleUpload = async (
    file: File,
    folder: 'certificates' | 'projects' | 'moments' | 'lifestyle',
    kind: 'image' | 'video',
    prevPath: string,
    onDone: (url: string, path: string) => void
  ) => {
    setUploading(true);
    try {
      const res = await uploadPortfolioMedia(file, folder, kind, prevPath);
      onDone(res.url, res.storagePath);
      onNotify('success', res.compressionInfo || tc.uploadSuccess);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : tc.uploadFailed);
    } finally {
      setUploading(false);
    }
  };

  const handleSaveEdu = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const existing = education.find((i) => i.id === eduEditId);
      const isNew = !eduEditId || eduEditId.startsWith('demo_');
      await upsertEducationEntry(
        {
          ...eduForm,
          id: eduEditId || 'new',
          isDemo: false,
          createdAt: existing?.createdAt,
        },
        isNew
      );
      await onRefresh();
      resetForms();
      onNotify('success', tc.eduSaved);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : tc.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const existing = achievements.find((i) => i.id === achEditId);
      const isNew = !achEditId || achEditId.startsWith('demo_');
      await upsertAchievementEntry(
        {
          ...achForm,
          id: achEditId || 'new',
          isDemo: false,
          createdAt: existing?.createdAt,
        },
        isNew
      );
      await onRefresh();
      resetForms();
      onNotify('success', tc.achSaved);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : tc.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProj = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const existing = projects.find((i) => i.id === projEditId);
      const isNew = !projEditId || projEditId.startsWith('demo_');
      await upsertProjectEntry(
        {
          ...projForm,
          id: projEditId || 'new',
          isDemo: false,
          createdAt: existing?.createdAt,
        },
        isNew
      );
      await onRefresh();
      resetForms();
      onNotify('success', tc.projSaved);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : tc.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveMom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!momForm.imageUrl) {
      onNotify('error', tc.momRequiredImage);
      return;
    }
    setSaving(true);
    try {
      const existing = moments.find((i) => i.id === momEditId);
      const isNew = !momEditId || momEditId.startsWith('demo_');
      await upsertMomentEntry(
        {
          ...momForm,
          id: momEditId || 'new',
          isDemo: false,
          createdAt: existing?.createdAt,
        },
        isNew
      );
      await onRefresh();
      resetForms();
      onNotify('success', tc.momSaved);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : tc.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveLife = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const existing = lifestyleItems.find((i) => i.id === lifeEditId);
      const isNew = !lifeEditId || lifeEditId.startsWith('demo_');
      await upsertLifestyleEntry(
        {
          ...lifeForm,
          widgetKey: selectedLifestyle,
          id: lifeEditId || 'new',
          isDemo: false,
          createdAt: existing?.createdAt,
        },
        isNew
      );
      await onRefresh();
      resetForms();
      onNotify('success', tc.lifeSaved);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : tc.saveFailed);
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (
    col: 'education' | 'achievements' | 'projects' | 'moments' | 'lifestyle_items',
    id: string,
    label: string,
    storagePath?: string
  ) => {
    if (id.startsWith('demo_')) {
      onNotify('info', tc.demoDeleteNotice);
      return;
    }
    onRequestConfirm(tc.deleteItemTitle, `${tc.deleteItemPrefix} "${label}"?`, async () => {
      await deletePortfolioItem(col, id, storagePath);
      await onRefresh();
      onNotify('success', tc.itemDeleted);
    });
  };

  const filteredLife = lifestyleItems.filter((i) => i.widgetKey === selectedLifestyle);

  return (
    <div className="space-y-6">
      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-stone-100 dark:bg-stone-900 rounded-xl border border-stone-200 dark:border-stone-800">
        {(
          [
            ['education', tc.tabEducation],
            ['achievements', tc.tabAchievements],
            ['projects', tc.tabProjects],
            ['moments', tc.tabMoments],
            ['lifestyle', tc.tabLifestyle],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setSection(key);
              resetForms();
            }}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              section === key
                ? 'bg-white dark:bg-stone-800 text-stone-950 dark:text-white shadow-xs'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* EDUCATION */}
      {section === 'education' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveEdu}
            className="lg:col-span-5 space-y-3 bg-stone-50 dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800"
          >
            <h4 className="text-sm font-bold text-stone-900 dark:text-white">
              {eduEditId ? tc.editEducation : tc.addEducation}
            </h4>
            <input
              type="text"
              required
              placeholder={tc.examPlaceholder}
              value={eduForm.examName}
              onChange={(e) => setEduForm({ ...eduForm, examName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <input
              type="text"
              required
              placeholder={t.education.institution}
              value={eduForm.institution}
              onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder={t.education.board}
                value={eduForm.board}
                onChange={(e) => setEduForm({ ...eduForm, board: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              <input
                type="text"
                placeholder={t.education.group}
                value={eduForm.group}
                onChange={(e) => setEduForm({ ...eduForm, group: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder={tc.yearPlaceholder}
                value={eduForm.year}
                onChange={(e) => setEduForm({ ...eduForm, year: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              <input
                type="text"
                placeholder={tc.gpaPlaceholder}
                value={eduForm.gpa}
                onChange={(e) => setEduForm({ ...eduForm, gpa: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300">
              <input
                type="checkbox"
                checked={eduForm.isVisible}
                onChange={(e) => setEduForm({ ...eduForm, isVisible: e.target.checked })}
              />
              <span>{tc.visiblePublic}</span>
            </label>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white thunder-gradient-bg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{saving ? t.admin.saving : tc.saveEntry}</span>
              </button>
              {eduEditId && (
                <button
                  type="button"
                  onClick={resetForms}
                  className="px-3 py-2 rounded-lg text-xs border border-stone-300 dark:border-stone-700 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {education.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                    {item.examName}
                  </div>
                  <div className="text-xs text-stone-500 truncate">
                    {item.institution} · {item.year} · {item.gpa}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEduEditId(item.id);
                        setEduForm({ ...item });
                      }}
                      className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 cursor-pointer"
                      aria-label={t.common.edit}
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => confirmDelete('education', item.id, item.examName)}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                      aria-label={t.common.delete}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      {/* ACHIEVEMENTS */}
      {section === 'achievements' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveAch}
            className="lg:col-span-5 space-y-3 bg-stone-50 dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800"
          >
            <h4 className="text-sm font-bold text-stone-900 dark:text-white">
              {achEditId ? tc.editAchievement : tc.addAchievement}
            </h4>
            <input
              type="text"
              required
              placeholder={tc.titlePlaceholder}
              value={achForm.title}
              onChange={(e) => setAchForm({ ...achForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder={tc.issuerPlaceholder}
                value={achForm.issuer}
                onChange={(e) => setAchForm({ ...achForm, issuer: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              <input
                type="text"
                placeholder={tc.yearShortPlaceholder}
                value={achForm.year}
                onChange={(e) => setAchForm({ ...achForm, year: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
            </div>
            <textarea
              rows={3}
              required
              placeholder={tc.descriptionPlaceholder}
              value={achForm.description}
              onChange={(e) => setAchForm({ ...achForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <div className="space-y-1.5">
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-xs font-medium cursor-pointer">
                <FileUp className="w-4 h-4 text-orange-600" />
                <span>{uploading ? t.admin.uploading : tc.uploadCertBtn}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleUpload(file, 'certificates', 'image', achForm.storagePath, (url, path) =>
                        setAchForm((prev) => ({ ...prev, imageUrl: url, storagePath: path }))
                      );
                    }
                  }}
                />
              </label>
              {achForm.imageUrl && (
                <p className="text-xs text-emerald-600 truncate">
                  {tc.imageReady} {achForm.imageUrl}
                </p>
              )}
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={saving || uploading}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white thunder-gradient-bg cursor-pointer"
              >
                {saving ? t.admin.saving : tc.saveAchievement}
              </button>
              {achEditId && (
                <button
                  type="button"
                  onClick={resetForms}
                  className="px-3 py-2 rounded-lg text-xs border border-stone-300 dark:border-stone-700 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {achievements.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-stone-500 truncate">
                    {item.issuer} · {item.year}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setAchEditId(item.id);
                      setAchForm({ ...item });
                    }}
                    className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 cursor-pointer"
                    aria-label={t.common.edit}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => confirmDelete('achievements', item.id, item.title, item.storagePath)}
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                    aria-label={t.common.delete}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROJECTS */}
      {section === 'projects' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveProj}
            className="lg:col-span-5 space-y-3 bg-stone-50 dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800"
          >
            <h4 className="text-sm font-bold text-stone-900 dark:text-white">
              {projEditId ? tc.editProject : tc.addProject}
            </h4>
            <input
              type="text"
              required
              placeholder={tc.projectTitlePlaceholder}
              value={projForm.title}
              onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={projForm.category}
                onChange={(e) =>
                  setProjForm({ ...projForm, category: e.target.value as ProjectCategory })
                }
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              >
                <option value="photos">{t.projects.photos}</option>
                <option value="videos">{t.projects.videos}</option>
                <option value="others">{t.projects.others}</option>
              </select>
              <input
                type="text"
                placeholder={tc.yearShortPlaceholder}
                value={projForm.year}
                onChange={(e) => setProjForm({ ...projForm, year: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
            </div>
            <input
              type="url"
              placeholder={tc.externalLinkPlaceholder}
              value={projForm.externalLink}
              onChange={(e) => setProjForm({ ...projForm, externalLink: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder={tc.descriptionPlaceholder}
              value={projForm.description}
              onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-xs font-medium cursor-pointer">
                <FileUp className="w-4 h-4 text-orange-600" />
                <span>{uploading ? t.admin.uploadingShort : tc.uploadMediaBtn}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,video/mp4,video/webm"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const kind = file.type.startsWith('video/') ? 'video' : 'image';
                      handleUpload(file, 'projects', kind, projForm.storagePath, (url, path) =>
                        setProjForm((prev) => ({
                          ...prev,
                          mediaUrl: url,
                          thumbnailUrl: kind === 'image' ? url : prev.thumbnailUrl,
                          storagePath: path,
                        }))
                      );
                    }
                  }}
                />
              </label>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={saving || uploading}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white thunder-gradient-bg cursor-pointer"
              >
                {saving ? t.admin.saving : tc.saveProject}
              </button>
              {projEditId && (
                <button
                  type="button"
                  onClick={resetForms}
                  className="px-3 py-2 rounded-lg text-xs border border-stone-300 dark:border-stone-700 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {projects.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-xs text-stone-500 truncate">
                    {t.projects[item.category]} · {item.year}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setProjEditId(item.id);
                      setProjForm({ ...item });
                    }}
                    className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 cursor-pointer"
                    aria-label={t.common.edit}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => confirmDelete('projects', item.id, item.title, item.storagePath)}
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                    aria-label={t.common.delete}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOMENTS */}
      {section === 'moments' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleSaveMom}
            className="lg:col-span-5 space-y-3 bg-stone-50 dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800"
          >
            <h4 className="text-sm font-bold text-stone-900 dark:text-white">
              {momEditId ? tc.editMoment : tc.addMoment}
            </h4>
            <input
              type="text"
              required
              placeholder={tc.momentTitlePlaceholder}
              value={momForm.title}
              onChange={(e) => setMomForm({ ...momForm, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder={tc.dateLabelPlaceholder}
                value={momForm.dateLabel}
                onChange={(e) => setMomForm({ ...momForm, dateLabel: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              <input
                type="text"
                placeholder={tc.locationPlaceholder}
                value={momForm.location}
                onChange={(e) => setMomForm({ ...momForm, location: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
            </div>
            <textarea
              rows={2}
              placeholder={tc.captionPlaceholder}
              value={momForm.caption}
              onChange={(e) => setMomForm({ ...momForm, caption: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
            />
            <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-xs font-medium cursor-pointer">
              <FileUp className="w-4 h-4 text-orange-600" />
              <span>{uploading ? t.admin.uploadingShort : tc.uploadGalleryBtn}</span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    handleUpload(file, 'moments', 'image', momForm.storagePath, (url, path) =>
                      setMomForm((prev) => ({ ...prev, imageUrl: url, storagePath: path }))
                    );
                  }
                }}
              />
            </label>
            {momForm.imageUrl && (
              <p className="text-xs text-emerald-600 truncate">
                {tc.photoReady} {momForm.imageUrl}
              </p>
            )}
            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                disabled={saving || uploading}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white thunder-gradient-bg cursor-pointer"
              >
                {saving ? t.admin.saving : tc.saveMoment}
              </button>
              {momEditId && (
                <button
                  type="button"
                  onClick={resetForms}
                  className="px-3 py-2 rounded-lg text-xs border border-stone-300 dark:border-stone-700 cursor-pointer"
                >
                  {t.common.cancel}
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {moments.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-stone-500 truncate">
                      {item.location} · {item.dateLabel}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setMomEditId(item.id);
                      setMomForm({ ...item });
                    }}
                    className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 cursor-pointer"
                    aria-label={t.common.edit}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => confirmDelete('moments', item.id, item.title, item.storagePath)}
                    className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                    aria-label={t.common.delete}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LIFESTYLE 10 WIDGETS */}
      {section === 'lifestyle' && (
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-stone-500 mb-1.5">
              {tc.selectLifestyleLabel}
            </label>
            <select
              value={selectedLifestyle}
              onChange={(e) => {
                setSelectedLifestyle(e.target.value as LifestyleWidgetKey);
                resetForms();
              }}
              className="w-full sm:w-80 px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm font-medium"
            >
              {LIFESTYLE_WIDGET_ORDER.map((k) => (
                <option key={k} value={k}>
                  {t.widgets[k].title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveLife}
              className="lg:col-span-5 space-y-3 bg-stone-50 dark:bg-stone-900 p-5 rounded-2xl border border-stone-200 dark:border-stone-800"
            >
              <h4 className="text-sm font-bold text-stone-900 dark:text-white">
                {lifeEditId ? tc.editItem : `${tc.addToPrefix} ${t.widgets[selectedLifestyle].title}`}
              </h4>
              <input
                type="text"
                required
                placeholder={tc.titlePlaceholder}
                value={lifeForm.title}
                onChange={(e) => setLifeForm({ ...lifeForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              <input
                type="text"
                placeholder={tc.subtitlePlaceholder}
                value={lifeForm.subtitle}
                onChange={(e) => setLifeForm({ ...lifeForm, subtitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              {selectedLifestyle === 'favorite_colors' && (
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={lifeForm.colorHex || '#FF5C00'}
                    onChange={(e) => setLifeForm({ ...lifeForm, colorHex: e.target.value })}
                    className="w-10 h-9 rounded border border-stone-200 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={lifeForm.colorHex}
                    onChange={(e) => setLifeForm({ ...lifeForm, colorHex: e.target.value })}
                    placeholder="#FF5C00"
                    className="flex-1 px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm font-mono-tabular"
                  />
                </div>
              )}
              <textarea
                rows={3}
                required
                placeholder={tc.descriptionPlaceholder}
                value={lifeForm.description}
                onChange={(e) => setLifeForm({ ...lifeForm, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-950 text-sm"
              />
              <label className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-950 text-xs font-medium cursor-pointer">
                <FileUp className="w-4 h-4 text-orange-600" />
                <span>{uploading ? t.admin.uploadingShort : tc.uploadImageBtn}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleUpload(file, 'lifestyle', 'image', lifeForm.storagePath, (url, path) =>
                        setLifeForm((prev) => ({ ...prev, imageUrl: url, storagePath: path }))
                      );
                    }
                  }}
                />
              </label>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white thunder-gradient-bg cursor-pointer"
                >
                  {saving ? t.admin.saving : tc.saveItem}
                </button>
                {lifeEditId && (
                  <button
                    type="button"
                    onClick={resetForms}
                    className="px-3 py-2 rounded-lg text-xs border border-stone-300 dark:border-stone-700 cursor-pointer"
                  >
                    {t.common.cancel}
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {filteredLife.length === 0 ? (
                <p className="text-sm text-stone-500">{tc.noEntriesInCategory}</p>
              ) : (
                filteredLife.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-stone-900 dark:text-white truncate">
                        {item.title}
                      </div>
                      <div className="text-xs text-stone-500 truncate">{item.subtitle}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setLifeEditId(item.id);
                          setLifeForm({ ...item });
                        }}
                        className="p-2 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-600 cursor-pointer"
                        aria-label={t.common.edit}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          confirmDelete('lifestyle_items', item.id, item.title, item.storagePath)
                        }
                        className="p-2 rounded-lg hover:bg-red-50 text-red-600 cursor-pointer"
                        aria-label={t.common.delete}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
