import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Film,
  ImageOff,
  Link as LinkIcon,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import {
  compressFilmstripImageToDataUrl,
  DEMO_FILMSTRIP_PHOTOS,
  localizeFilmstripPhoto,
} from '../services/filmstripStorage';
import {
  MAX_FILMSTRIP_PHOTOS,
  type FilmstripPhoto,
  type Language,
} from '../types/portfolio';

interface AdminFilmstripTabProps {
  lang: Language;
  photos: FilmstripPhoto[];
  visible: boolean;
  onUpdatePhotos: (nextPhotos: FilmstripPhoto[]) => void;
  onToggleVisibility: (nextVisible: boolean) => void;
  onNotify: (type: 'success' | 'error' | 'info', text: string) => void;
  onRequestConfirm: (title: string, description: string, action: () => Promise<void>) => void;
}

export const AdminFilmstripTab: React.FC<AdminFilmstripTabProps> = ({
  lang,
  photos,
  visible,
  onUpdatePhotos,
  onToggleVisibility,
  onNotify,
  onRequestConfirm,
}) => {
  const t = TRANSLATIONS[lang];
  const [compressing, setCompressing] = React.useState(false);
  const [draftTitle, setDraftTitle] = React.useState('');
  const [draftCaption, setDraftCaption] = React.useState('');
  const [draftUrl, setDraftUrl] = React.useState('');

  const remainingSlots = Math.max(0, MAX_FILMSTRIP_PHOTOS - photos.length);
  const isFull = remainingSlots === 0;

  const handleDeviceUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    if (isFull) {
      onNotify('error', t.filmstrip.maxLimitReached);
      return;
    }

    const selected = Array.from(files).slice(0, remainingSlots);
    setCompressing(true);

    try {
      const created: FilmstripPhoto[] = [];
      let lastCompressionNote = '';

      for (let i = 0; i < selected.length; i++) {
        const file = selected[i];
        const { dataUrl, compressionInfo } = await compressFilmstripImageToDataUrl(file);
        lastCompressionNote = compressionInfo;

        const cleanBaseName =
          file.name
            .replace(/\.[^.]+$/, '')
            .replace(/[_-]+/g, ' ')
            .trim()
            .slice(0, 60) || `Frame ${photos.length + created.length + 1}`;

        const chosenTitle =
          selected.length === 1 && draftTitle.trim() ? draftTitle.trim() : cleanBaseName;
        const chosenCaption = selected.length === 1 ? draftCaption.trim() : '';

        created.push({
          id: `film_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 6)}`,
          title: chosenTitle,
          titleBn: lang === 'bn' ? chosenTitle : undefined,
          caption: chosenCaption,
          captionBn: lang === 'bn' && chosenCaption ? chosenCaption : undefined,
          imageUrl: dataUrl,
          order: photos.length + created.length,
          isDemo: false,
        });
      }

      onUpdatePhotos([...photos, ...created]);
      setDraftTitle('');
      setDraftCaption('');
      onNotify(
        'success',
        `${created.length} ${t.filmstrip.uploadedToast}${
          lastCompressionNote ? ` (${lastCompressionNote})` : ''
        }`
      );
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.photoUploadFailed);
    } finally {
      setCompressing(false);
    }
  };

  const handleAddByUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFull) {
      onNotify('error', t.filmstrip.maxLimitReached);
      return;
    }
    const cleanUrl = draftUrl.trim();
    if (!cleanUrl) return;

    const chosenTitle =
      draftTitle.trim() || `Frame ${photos.length + 1}`;
    const chosenCaption = draftCaption.trim();

    const nextItem: FilmstripPhoto = {
      id: `film_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      title: chosenTitle,
      titleBn: lang === 'bn' ? chosenTitle : undefined,
      caption: chosenCaption,
      captionBn: lang === 'bn' && chosenCaption ? chosenCaption : undefined,
      imageUrl: cleanUrl,
      order: photos.length,
      isDemo: false,
    };

    try {
      onUpdatePhotos([...photos, nextItem]);
      setDraftUrl('');
      setDraftTitle('');
      setDraftCaption('');
      onNotify('success', `1 ${t.filmstrip.uploadedToast}`);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.saveFailed);
    }
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= photos.length) return;
    const next = [...photos];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    try {
      onUpdatePhotos(next);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.saveFailed);
    }
  };

  const handleFieldChange = (
    id: string,
    field: 'title' | 'caption',
    value: string
  ) => {
    const next = photos.map((item) => {
      if (item.id !== id) return item;
      if (lang === 'bn') {
        return field === 'title'
          ? { ...item, titleBn: value, title: item.title || value }
          : { ...item, captionBn: value, caption: item.caption || value };
      }
      return { ...item, [field]: value };
    });
    try {
      onUpdatePhotos(next);
    } catch (err) {
      onNotify('error', err instanceof Error ? err.message : t.admin.saveFailed);
    }
  };

  const handleDelete = (photo: FilmstripPhoto, label: string) => {
    onRequestConfirm(
      t.filmstrip.deleteConfirmTitle,
      `${t.filmstrip.deleteConfirmDesc} (${label})`,
      async () => {
        const next = photos.filter((item) => item.id !== photo.id);
        onUpdatePhotos(next);
        onNotify('success', t.filmstrip.frameDeleted);
      }
    );
  };

  const handleRestoreDemo = () => {
    onRequestConfirm(
      t.filmstrip.restoreDemoConfirmTitle,
      t.filmstrip.restoreDemoConfirmDesc,
      async () => {
        onUpdatePhotos(DEMO_FILMSTRIP_PHOTOS);
        onNotify('success', t.filmstrip.restoreDemoSuccess);
      }
    );
  };

  return (
    <div className="space-y-6">
      {/* Header + Auto-Save + Show/Hide Toggle */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-stone-200 dark:border-stone-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Film className="w-5 h-5 text-orange-600 shrink-0" />
            <h3 className="text-lg font-bold text-stone-950 dark:text-white">
              {t.filmstrip.adminTitle}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            {t.filmstrip.adminSubtitle}
          </p>
          <p className="text-[11px] font-mono-tabular text-amber-700 dark:text-amber-300">
            {t.filmstrip.autoSavedNote} · {photos.length} / {MAX_FILMSTRIP_PHOTOS}{' '}
            {t.filmstrip.maxLimitBadge}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              onToggleVisibility(!visible);
              onNotify('info', t.filmstrip.visibilityUpdated);
            }}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              visible
                ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-300'
            }`}
          >
            {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{t.filmstrip.showOnPublic}</span>
          </button>

          <button
            type="button"
            onClick={handleRestoreDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-100 dark:hover:bg-stone-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-orange-600" />
            <span>{t.filmstrip.restoreDemoBtn}</span>
          </button>
        </div>
      </div>

      {!visible && (
        <div className="p-3.5 rounded-xl border border-amber-300/70 bg-amber-50/70 dark:bg-amber-950/20 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200">
          {t.filmstrip.hideNotice}
        </div>
      )}

      {/* Upload & Add Frame Panel */}
      <div className="p-4 sm:p-5 rounded-2xl bg-stone-50/80 dark:bg-stone-950/70 border border-stone-200 dark:border-stone-800 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            maxLength={100}
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder={t.filmstrip.optionalTitlePlaceholder}
            className="px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
          />
          <input
            type="text"
            maxLength={220}
            value={draftCaption}
            onChange={(e) => setDraftCaption(e.target.value)}
            placeholder={t.filmstrip.optionalCaptionPlaceholder}
            className="px-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-sm"
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <label
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white thunder-gradient-bg whitespace-nowrap shrink-0 ${
              isFull || compressing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>
              {compressing ? t.filmstrip.compressingPhotos : t.filmstrip.uploadFromDevice}
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              disabled={isFull || compressing}
              className="hidden"
              onChange={(e) => {
                handleDeviceUpload(e.target.files);
                e.target.value = '';
              }}
            />
          </label>

          <form onSubmit={handleAddByUrl} className="flex-1 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <LinkIcon className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                value={draftUrl}
                disabled={isFull}
                onChange={(e) => setDraftUrl(e.target.value)}
                placeholder={t.filmstrip.photoUrlPlaceholder}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-xs sm:text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={isFull || !draftUrl.trim()}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.filmstrip.addByUrlBtn}
            </button>
          </form>
        </div>

        <p className="text-[11px] text-stone-500 dark:text-stone-400">
          {isFull ? t.filmstrip.maxLimitReached : t.filmstrip.uploadMultipleHint}
        </p>
      </div>

      {/* Frames Grid */}
      {photos.length === 0 ? (
        <div className="p-8 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 text-center text-sm text-stone-500">
          {t.filmstrip.emptyAdminState}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, index) => {
            const localized = localizeFilmstripPhoto(photo, lang);
            return (
              <div
                key={photo.id}
                className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 overflow-hidden flex flex-col shadow-xs"
              >
                {/* Frame Thumbnail + Index + Reorder/Delete Controls */}
                <div className="relative h-36 bg-stone-100 dark:bg-stone-900">
                  {photo.imageUrl ? (
                    <img
                      src={photo.imageUrl}
                      alt={localized.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-stone-400">
                      <ImageOff className="w-6 h-6" />
                    </div>
                  )}

                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-stone-950/75 text-amber-200 text-[11px] font-mono-tabular">
                    #{String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="absolute top-2 right-2 flex items-center gap-1">
                    <button
                      type="button"
                      disabled={index === 0}
                      aria-label={t.filmstrip.moveLeft}
                      title={t.filmstrip.moveLeft}
                      onClick={() => handleMove(index, -1)}
                      className="p-1.5 rounded-lg bg-stone-950/75 hover:bg-stone-950 text-white disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === photos.length - 1}
                      aria-label={t.filmstrip.moveRight}
                      title={t.filmstrip.moveRight}
                      onClick={() => handleMove(index, 1)}
                      className="p-1.5 rounded-lg bg-stone-950/75 hover:bg-stone-950 text-white disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={t.filmstrip.deleteFrame}
                      title={t.filmstrip.deleteFrame}
                      onClick={() => handleDelete(photo, localized.title)}
                      className="p-1.5 rounded-lg bg-red-600/90 hover:bg-red-600 text-white cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Inline Editable Title & Caption */}
                <div className="p-3.5 space-y-2.5 flex-1">
                  <div>
                    <label className="block text-[11px] font-medium text-stone-500 mb-1">
                      {t.filmstrip.titleFieldLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={100}
                      value={localized.title}
                      onChange={(e) => handleFieldChange(photo.id, 'title', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-xs font-medium text-stone-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-stone-500 mb-1">
                      {t.filmstrip.captionFieldLabel}
                    </label>
                    <input
                      type="text"
                      maxLength={220}
                      value={localized.caption}
                      onChange={(e) => handleFieldChange(photo.id, 'caption', e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 text-xs text-stone-600 dark:text-stone-300"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
