import {
  ArrowUpRight,
  Award,
  Camera,
  Clapperboard,
  Compass,
  FileText,
  FolderKanban,
  GraduationCap,
  Heart,
  Palette,
  Sparkles,
  Star,
  Tv,
  User,
  Users,
  Utensils,
} from 'lucide-react';
import React from 'react';
import { LIFESTYLE_WIDGET_ORDER, TRANSLATIONS } from '../i18n/translations';
import type {
  AchievementEntry,
  AnyWidgetKey,
  EducationEntry,
  Language,
  LifestyleEntry,
  LifestyleWidgetKey,
  MomentEntry,
  PortfolioProfile,
  ProjectEntry,
  WidgetSettings,
} from '../types/portfolio';

interface BentoGridProps {
  lang: Language;
  profile: PortfolioProfile;
  settings: WidgetSettings;
  education: EducationEntry[];
  achievements: AchievementEntry[];
  projects: ProjectEntry[];
  moments: MomentEntry[];
  lifestyleItems: LifestyleEntry[];
  onSelectWidget: (key: AnyWidgetKey) => void;
}

const LIFESTYLE_ICONS: Record<LifestyleWidgetKey, React.FC<{ className?: string }>> = {
  dreams_goals: Compass,
  favorite_movies: Clapperboard,
  favorite_animes: Sparkles,
  favorite_colors: Palette,
  favorite_dramas: Tv,
  favorite_foods: Utensils,
  travel_history: Compass,
  favorite_persons: Star,
  loving_person: Heart,
  people_who_know_me: Users,
};

export const BentoGrid: React.FC<BentoGridProps> = ({
  lang,
  profile,
  settings,
  education,
  achievements,
  projects,
  moments,
  lifestyleItems,
  onSelectWidget,
}) => {
  const t = TRANSLATIONS[lang];

  const visibleEdu = education.filter((i) => i.isVisible);
  const visibleAch = achievements.filter((i) => i.isVisible);
  const visibleProj = projects.filter((i) => i.isVisible);
  const visibleMom = moments.filter((i) => i.isVisible);

  const featuredProjImg =
    visibleProj.find((p) => p.thumbnailUrl || p.mediaUrl)?.thumbnailUrl ||
    visibleProj.find((p) => p.mediaUrl)?.mediaUrl ||
    '';
  const featuredMomImg = visibleMom[0]?.imageUrl || '';
  const featuredAchImg = visibleAch.find((a) => a.imageUrl)?.imageUrl || '';

  return (
    <>
      {/* Main Core Widgets Bento Grid */}
      <section id="portfolio" className="py-6 sm:py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-white">
              {t.sections.coreBentoTitle}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400">
              {t.sections.coreBentoSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Personal Information */}
            {settings.personalInfo && (
              <button
                type="button"
                onClick={() => onSelectWidget('personalInfo')}
                className="group text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                    {t.widgets.personalInfo.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {t.widgets.personalInfo.subtitle}
                  </p>
                  <dl className="mt-4 space-y-2 text-sm text-stone-700 dark:text-stone-300">
                    <div className="flex justify-between gap-2">
                      <dt className="text-stone-500 dark:text-stone-400">{t.personal.fullName}</dt>
                      <dd className="font-medium truncate">{profile.fullName}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-stone-500 dark:text-stone-400">{t.personal.sex}</dt>
                      <dd className="font-medium">{t.personal.sexValues[profile.sex]}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-stone-500 dark:text-stone-400">{t.personal.birthday}</dt>
                      <dd className="font-medium font-mono-tabular">{profile.birthday || '—'}</dd>
                    </div>
                  </dl>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-medium text-orange-600 dark:text-orange-400">
                  {t.common.viewDetails} →
                </div>
              </button>
            )}

            {/* 2. Education */}
            {settings.education && (
              <button
                type="button"
                onClick={() => onSelectWidget('education')}
                className="group text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                    {t.widgets.education.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {visibleEdu.length} {t.common.items} · {t.widgets.education.subtitle}
                  </p>
                  {visibleEdu[0] ? (
                    <div className="mt-4 space-y-1">
                      <p className="text-sm font-medium text-stone-900 dark:text-stone-100 line-clamp-1">
                        {visibleEdu[0].examName}
                      </p>
                      <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-1">
                        {visibleEdu[0].institution}
                      </p>
                      <p className="text-xs font-mono-tabular text-stone-500 dark:text-stone-400">
                        {visibleEdu[0].year} · {visibleEdu[0].gpa}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-stone-500">{t.common.emptyState}</p>
                  )}
                </div>
                <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-medium text-orange-600 dark:text-orange-400">
                  {t.common.viewDetails} →
                </div>
              </button>
            )}

            {/* 3. Achievements */}
            {settings.achievements && (
              <button
                type="button"
                onClick={() => onSelectWidget('achievements')}
                className="group text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                      <Award className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                    {t.widgets.achievements.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {visibleAch.length} {t.common.items} · {t.widgets.achievements.subtitle}
                  </p>
                  {featuredAchImg && (
                    <div className="mt-4 h-24 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800">
                      <img
                        src={featuredAchImg}
                        alt={visibleAch[0]?.title || 'Achievement'}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  {visibleAch[0] && (
                    <p className="mt-3 text-sm font-medium text-stone-800 dark:text-stone-200 line-clamp-1">
                      {visibleAch[0].title}
                    </p>
                  )}
                </div>
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-medium text-orange-600 dark:text-orange-400">
                  {t.common.viewDetails} →
                </div>
              </button>
            )}

            {/* 4. Projects & Works (Wide Bento Card) */}
            {settings.projects && (
              <button
                type="button"
                onClick={() => onSelectWidget('projects')}
                className="group md:col-span-2 text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 grid grid-cols-1 sm:grid-cols-12 cursor-pointer"
              >
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                        <FolderKanban className="w-5 h-5" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold text-stone-950 dark:text-white">
                      {t.widgets.projects.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                      {visibleProj.length} {t.common.items} · {t.projects.photos} / {t.projects.videos} /{' '}
                      {t.projects.others}
                    </p>
                    {visibleProj[0] && (
                      <p className="mt-4 text-sm text-stone-600 dark:text-stone-300 line-clamp-3 leading-relaxed">
                        {visibleProj[0].title} — {visibleProj[0].description}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-medium text-orange-600 dark:text-orange-400">
                    {t.common.viewDetails} →
                  </div>
                </div>

                <div className="sm:col-span-5 min-h-[200px] bg-stone-100 dark:bg-stone-800 relative">
                  {featuredProjImg ? (
                    <img
                      src={featuredProjImg}
                      alt={visibleProj[0]?.title || 'Project Showcase'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full thunder-gradient-bg flex items-center justify-center text-white p-6">
                      <FolderKanban className="w-10 h-10 opacity-85" />
                    </div>
                  )}
                </div>
              </button>
            )}

            {/* 5. CV Card */}
            {settings.cv && (
              <button
                type="button"
                onClick={() => onSelectWidget('cv')}
                className="group text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-stone-950 dark:text-white">
                    {t.widgets.cv.title}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {t.widgets.cv.subtitle}
                  </p>
                  <div className="mt-4 p-3 rounded-xl bg-stone-50 dark:bg-stone-800/70 text-xs font-mono-tabular text-stone-700 dark:text-stone-300 truncate">
                    {profile.cvFileName || 'Curriculum_Vitae.pdf'}
                  </div>
                </div>
                <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-medium text-orange-600 dark:text-orange-400">
                  {t.cv.openPdf} →
                </div>
              </button>
            )}

            {/* 6. Moments Gallery (Full-width feature strip on lg if needed, or balanced card) */}
            {settings.moments && (
              <button
                type="button"
                onClick={() => onSelectWidget('moments')}
                className="group md:col-span-2 lg:col-span-3 text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 grid grid-cols-1 md:grid-cols-12 cursor-pointer"
              >
                <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                        <Camera className="w-5 h-5" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                    </div>
                    <h3 className="text-xl font-semibold text-stone-950 dark:text-white">
                      {t.widgets.moments.title}
                    </h3>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                      {visibleMom.length} {t.common.items} · {t.widgets.moments.subtitle}
                    </p>
                    {visibleMom[0] && (
                      <p className="mt-3 text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                        {visibleMom[0].title} · {visibleMom[0].location}
                      </p>
                    )}
                  </div>
                  <div className="mt-5 pt-3 border-t border-stone-100 dark:border-stone-800 text-xs font-medium text-orange-600 dark:text-orange-400">
                    {t.common.viewDetails} →
                  </div>
                </div>

                <div className="md:col-span-7 grid grid-cols-3 gap-1.5 p-2 bg-stone-50 dark:bg-stone-950 min-h-[190px]">
                  {visibleMom.slice(0, 3).map((mom) => (
                    <div key={mom.id} className="rounded-xl overflow-hidden bg-stone-200 dark:bg-stone-800">
                      <img
                        src={mom.imageUrl || featuredMomImg}
                        alt={mom.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover min-h-[175px] group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ))}
                  {visibleMom.length === 0 && (
                    <div className="col-span-3 flex items-center justify-center text-sm text-stone-500">
                      {t.common.emptyState}
                    </div>
                  )}
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Lifestyle & Favorites 10-Widget Bento Grid */}
      <section id="lifestyle" className="py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-white">
              {t.sections.lifestyleTitle}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-stone-600 dark:text-stone-400">
              {t.sections.lifestyleSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {LIFESTYLE_WIDGET_ORDER.map((widgetKey) => {
              if (settings[widgetKey] === false) return null;
              const Icon = LIFESTYLE_ICONS[widgetKey];
              const items = lifestyleItems.filter(
                (item) => item.widgetKey === widgetKey && item.isVisible
              );
              const leadItem = items[0];
              const meta = t.widgets[widgetKey];

              return (
                <button
                  key={widgetKey}
                  type="button"
                  onClick={() => onSelectWidget(widgetKey)}
                  className="group text-left thunder-gold-card border border-amber-200/80 dark:border-stone-800 rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:border-orange-300 dark:hover:border-orange-700 transition-all duration-200 flex flex-col justify-between cursor-pointer min-h-[195px]"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-orange-50 dark:bg-orange-950/50 text-orange-600 flex items-center justify-center">
                        <Icon className="w-4 h-4" />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-orange-600 transition-colors" />
                    </div>

                    <h3 className="text-base font-semibold text-stone-950 dark:text-white leading-snug">
                      {meta.title}
                    </h3>

                    {leadItem?.imageUrl && (
                      <div className="mt-3 h-20 rounded-xl overflow-hidden bg-stone-100 dark:bg-stone-800">
                        <img
                          src={leadItem.imageUrl}
                          alt={leadItem.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}

                    {widgetKey === 'favorite_colors' && items.length > 0 && (
                      <div className="mt-3 flex items-center gap-2">
                        {items.slice(0, 4).map((c) => (
                          <span
                            key={c.id}
                            className="w-6 h-6 rounded-lg border border-stone-200 dark:border-stone-700 shadow-xs"
                            style={{ backgroundColor: c.colorHex || '#FF5C00' }}
                            title={c.title}
                          />
                        ))}
                      </div>
                    )}

                    <p className="mt-2.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-2">
                      {leadItem ? leadItem.title : meta.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-mono-tabular">
                      {items.length} {t.common.items}
                    </span>
                    <span className="text-orange-600 dark:text-orange-400 font-medium">
                      {t.common.viewDetails}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
