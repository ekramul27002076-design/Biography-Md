import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Maximize2,
  X,
} from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { sanitizeSafeUrl } from '../lib/security';
import type {
  AchievementEntry,
  AnyWidgetKey,
  EducationEntry,
  Language,
  LifestyleEntry,
  LifestyleWidgetKey,
  MomentEntry,
  PortfolioProfile,
  ProjectCategory,
  ProjectEntry,
} from '../types/portfolio';

interface WidgetModalProps {
  activeKey: AnyWidgetKey | null;
  lang: Language;
  profile: PortfolioProfile;
  education: EducationEntry[];
  achievements: AchievementEntry[];
  projects: ProjectEntry[];
  moments: MomentEntry[];
  lifestyleItems: LifestyleEntry[];
  onClose: () => void;
}

export const WidgetModal: React.FC<WidgetModalProps> = ({
  activeKey,
  lang,
  profile,
  education,
  achievements,
  projects,
  moments,
  lifestyleItems,
  onClose,
}) => {
  const t = TRANSLATIONS[lang];
  const [projectFilter, setProjectFilter] = React.useState<'all' | ProjectCategory>('all');
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    setProjectFilter('all');
    setLightboxIndex(null);
  }, [activeKey]);

  const visibleMoments = React.useMemo(
    () => moments.filter((m) => m.isVisible),
    [moments]
  );

  React.useEffect(() => {
    if (!activeKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && visibleMoments.length > 0) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % visibleMoments.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : (prev - 1 + visibleMoments.length) % visibleMoments.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeKey, lightboxIndex, visibleMoments.length, onClose]);

  if (!activeKey) return null;

  const meta = t.widgets[activeKey];
  const visibleEdu = education.filter((i) => i.isVisible);
  const visibleAch = achievements.filter((i) => i.isVisible);
  const visibleProj = projects.filter(
    (i) => i.isVisible && (projectFilter === 'all' || i.category === projectFilter)
  );

  const personalRows = [
    { label: t.personal.fullName, value: profile.fullName },
    { label: t.personal.nickname, value: profile.nickname },
    { label: t.personal.sex, value: t.personal.sexValues[profile.sex] },
    { label: t.personal.birthday, value: profile.birthday },
    { label: t.personal.fatherName, value: profile.fatherName },
    { label: t.personal.motherName, value: profile.motherName },
    { label: t.personal.siblings, value: profile.siblings },
    { label: t.personal.bloodGroup, value: profile.bloodGroup },
    { label: t.personal.presentAddress, value: profile.presentAddress },
    { label: t.personal.permanentAddress, value: profile.permanentAddress },
  ];

  const safeCvUrl = sanitizeSafeUrl(profile.cvUrl);

  return (
    <>
      {/* Modal on desktop, Bottom Sheet on mobile */}
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4">
        <div className="fixed inset-0" aria-hidden="true" onClick={onClose} />

        <div
          role="dialog"
          aria-modal="true"
          aria-label={meta.title}
          className="relative z-10 w-full sm:max-w-3xl max-h-[88vh] thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 sm:px-7 py-5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4 shrink-0">
            <div>
              <h2 className="text-xl font-bold text-stone-950 dark:text-white">{meta.title}</h2>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{meta.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.common.close}
              className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-900 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6">
            {/* 1. Personal Information Form View */}
            {activeKey === 'personalInfo' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalRows.map((row) => (
                  <div key={row.label} className="space-y-1">
                    <label className="block text-xs font-medium text-stone-500 dark:text-stone-400">
                      {row.label}
                    </label>
                    <div className="px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm font-medium text-stone-900 dark:text-stone-100">
                      {row.value || '—'}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 2. Education Form View */}
            {activeKey === 'education' && (
              <div className="space-y-6">
                {visibleEdu.length === 0 && (
                  <p className="text-sm text-stone-500">{t.common.emptyState}</p>
                )}
                {visibleEdu.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className={idx > 0 ? 'pt-6 border-t border-stone-200 dark:border-stone-800' : ''}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs text-stone-500 dark:text-stone-400">
                          {t.education.examName}
                        </span>
                        <div className="mt-1 px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm font-semibold text-stone-900 dark:text-stone-100">
                          {edu.examName}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-stone-500 dark:text-stone-400">
                          {t.education.institution}
                        </span>
                        <div className="mt-1 px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm font-medium text-stone-900 dark:text-stone-100">
                          {edu.institution}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-stone-500 dark:text-stone-400">
                          {t.education.board}
                        </span>
                        <div className="mt-1 px-3.5 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm text-stone-800 dark:text-stone-200">
                          {edu.board || '—'}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            {t.education.year}
                          </span>
                          <div className="mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm font-mono-tabular text-stone-900 dark:text-stone-100">
                            {edu.year}
                          </div>
                        </div>
                        <div>
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            {t.education.gpa}
                          </span>
                          <div className="mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm font-mono-tabular font-semibold text-orange-600">
                            {edu.gpa || '—'}
                          </div>
                        </div>
                        <div>
                          <span className="text-xs text-stone-500 dark:text-stone-400">
                            {t.education.group}
                          </span>
                          <div className="mt-1 px-3 py-2 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 truncate">
                            {edu.group || '—'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 3. Achievements */}
            {activeKey === 'achievements' && (
              <div className="space-y-6">
                {visibleAch.length === 0 && (
                  <p className="text-sm text-stone-500">{t.common.emptyState}</p>
                )}
                {visibleAch.map((ach, idx) => (
                  <div
                    key={ach.id}
                    className={`grid grid-cols-1 sm:grid-cols-12 gap-5 ${
                      idx > 0 ? 'pt-6 border-t border-stone-200 dark:border-stone-800' : ''
                    }`}
                  >
                    {ach.imageUrl && (
                      <div className="sm:col-span-5 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                        <img
                          src={ach.imageUrl}
                          alt={ach.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-44 object-cover"
                        />
                      </div>
                    )}
                    <div className={ach.imageUrl ? 'sm:col-span-7' : 'sm:col-span-12'}>
                      <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                        {ach.issuer} {ach.year ? `· ${ach.year}` : ''}
                      </div>
                      <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                        {ach.title}
                      </h3>
                      <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                        {ach.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 4. Projects & Works */}
            {activeKey === 'projects' && (
              <div className="space-y-6">
                <div className="inline-flex items-center gap-1 p-1 bg-stone-100 dark:bg-stone-900 rounded-xl border border-stone-200/80 dark:border-stone-800">
                  {(['all', 'photos', 'videos', 'others'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProjectFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        projectFilter === cat
                          ? 'bg-white dark:bg-stone-800 text-stone-950 dark:text-white shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                      }`}
                    >
                      {t.projects[cat]}
                    </button>
                  ))}
                </div>

                {visibleProj.length === 0 ? (
                  <p className="text-sm text-stone-500">{t.common.emptyState}</p>
                ) : (
                  <div className="space-y-6">
                    {visibleProj.map((proj, idx) => {
                      const safeExt = sanitizeSafeUrl(proj.externalLink);
                      return (
                        <div
                          key={proj.id}
                          className={`grid grid-cols-1 sm:grid-cols-12 gap-5 ${
                            idx > 0 ? 'pt-6 border-t border-stone-200 dark:border-stone-800' : ''
                          }`}
                        >
                          {(proj.category === 'videos' && proj.mediaUrl) || proj.thumbnailUrl || proj.mediaUrl ? (
                            <div className="sm:col-span-5 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                              {proj.category === 'videos' && proj.mediaUrl ? (
                                <video
                                  src={proj.mediaUrl}
                                  controls
                                  className="w-full h-44 object-cover bg-black"
                                />
                              ) : (
                                <img
                                  src={proj.thumbnailUrl || proj.mediaUrl}
                                  alt={proj.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-44 object-cover"
                                />
                              )}
                            </div>
                          ) : null}

                          <div
                            className={
                              proj.thumbnailUrl || proj.mediaUrl ? 'sm:col-span-7' : 'sm:col-span-12'
                            }
                          >
                            <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                              {t.projects[proj.category]} {proj.year ? `· ${proj.year}` : ''}
                            </div>
                            <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                              {proj.title}
                            </h3>
                            <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                              {proj.description}
                            </p>
                            {safeExt && (
                              <a
                                href={safeExt}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:underline"
                              >
                                <span>{t.projects.visitLink}</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 5. CV Preview, Open & Download */}
            {activeKey === 'cv' && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-orange-600 shrink-0" />
                    <span className="text-sm font-medium text-stone-900 dark:text-stone-100 truncate">
                      {profile.cvFileName || 'Curriculum_Vitae.pdf'}
                    </span>
                  </div>
                  {safeCvUrl && (
                    <div className="flex items-center gap-2">
                      <a
                        href={safeCvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-100 hover:bg-stone-100 dark:hover:bg-stone-800"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{t.cv.openPdf}</span>
                      </a>
                      <a
                        href={safeCvUrl}
                        download={profile.cvFileName || 'CV.pdf'}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white thunder-gradient-bg hover:opacity-95"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.cv.downloadPdf}</span>
                      </a>
                    </div>
                  )}
                </div>

                {safeCvUrl ? (
                  <div className="rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 h-[440px] bg-stone-100 dark:bg-stone-900">
                    <iframe
                      title={t.cv.previewTitle}
                      src={safeCvUrl}
                      className="w-full h-full"
                    />
                  </div>
                ) : (
                  <div className="p-6 rounded-2xl border border-stone-200 dark:border-stone-800 bg-stone-50/70 dark:bg-stone-900/60 space-y-4">
                    <p className="text-sm text-stone-600 dark:text-stone-300">
                      {t.cv.noPdfUploaded}
                    </p>
                    <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
                      <h4 className="text-base font-bold text-stone-950 dark:text-white">
                        {profile.fullName}
                      </h4>
                      <p className="text-xs text-stone-500 mt-0.5">{profile.tagline}</p>
                      <p className="text-sm text-stone-700 dark:text-stone-300 mt-3 leading-relaxed">
                        {profile.shortBio}
                      </p>
                      {visibleEdu.length > 0 && (
                        <div className="mt-4 space-y-2">
                          <div className="text-xs font-semibold text-stone-500">
                            {t.widgets.education.title}
                          </div>
                          {visibleEdu.map((e) => (
                            <div key={e.id} className="text-sm text-stone-800 dark:text-stone-200">
                              <span className="font-medium">{e.examName}</span> · {e.institution} ({e.year}) —{' '}
                              <span className="font-mono-tabular text-orange-600">{e.gpa}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 6. Moments Gallery */}
            {activeKey === 'moments' && (
              <div>
                {visibleMoments.length === 0 ? (
                  <p className="text-sm text-stone-500">{t.common.emptyState}</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {visibleMoments.map((mom, idx) => (
                      <button
                        key={mom.id}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="group text-left rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-900 cursor-pointer"
                      >
                        <div className="relative h-48 overflow-hidden bg-stone-200 dark:bg-stone-800">
                          <img
                            src={mom.imageUrl}
                            alt={mom.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <Maximize2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                        <div className="p-3.5">
                          <h4 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                            {mom.title}
                          </h4>
                          <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                            {mom.location} {mom.dateLabel ? `· ${mom.dateLabel}` : ''}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 7. Any of the 10 Lifestyle & Favorites Widgets */}
            {![
              'personalInfo',
              'education',
              'achievements',
              'projects',
              'cv',
              'moments',
            ].includes(activeKey) && (
              <div className="space-y-6">
                {(() => {
                  const items = lifestyleItems.filter(
                    (i) => i.widgetKey === (activeKey as LifestyleWidgetKey) && i.isVisible
                  );
                  if (items.length === 0) {
                    return <p className="text-sm text-stone-500">{t.common.emptyState}</p>;
                  }
                  return items.map((item, idx) => (
                    <div
                      key={item.id}
                      className={`grid grid-cols-1 sm:grid-cols-12 gap-4 items-start ${
                        idx > 0 ? 'pt-6 border-t border-stone-200 dark:border-stone-800' : ''
                      }`}
                    >
                      {item.imageUrl ? (
                        <div className="sm:col-span-4 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-36 object-cover"
                          />
                        </div>
                      ) : item.colorHex ? (
                        <div
                          className="sm:col-span-3 h-24 rounded-xl border border-stone-200 dark:border-stone-800 shadow-xs"
                          style={{ backgroundColor: item.colorHex }}
                        />
                      ) : null}

                      <div
                        className={
                          item.imageUrl
                            ? 'sm:col-span-8'
                            : item.colorHex
                              ? 'sm:col-span-9'
                              : 'sm:col-span-12'
                        }
                      >
                        {item.subtitle && (
                          <div className="text-xs text-stone-500 dark:text-stone-400 mb-1">
                            {item.subtitle}
                          </div>
                        )}
                        <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ));
                })()}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox for Moments Gallery */}
      {lightboxIndex !== null && visibleMoments[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Image Lightbox"
          className="fixed inset-0 z-[70] bg-black/92 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between text-white">
            <div className="text-sm font-mono-tabular text-stone-300">
              {lightboxIndex + 1} / {visibleMoments.length}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.common.close}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleMoments.length) % visibleMoments.length
                )
              }
              aria-label={t.common.previous}
              className="absolute left-1 sm:left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={visibleMoments[lightboxIndex].imageUrl}
              alt={visibleMoments[lightboxIndex].title}
              referrerPolicy="no-referrer"
              className="max-h-full max-w-full object-contain rounded-lg"
            />

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleMoments.length)}
              aria-label={t.common.next}
              className="absolute right-1 sm:right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center text-white max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold">{visibleMoments[lightboxIndex].title}</h3>
            <p className="text-sm text-stone-300 mt-1">{visibleMoments[lightboxIndex].caption}</p>
            <p className="text-xs text-stone-400 mt-1">
              {visibleMoments[lightboxIndex].location}
              {visibleMoments[lightboxIndex].dateLabel
                ? ` · ${visibleMoments[lightboxIndex].dateLabel}`
                : ''}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
