import { ChevronLeft, ChevronRight, Film, ImageOff, Maximize2, X } from 'lucide-react';
import React from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { localizeFilmstripPhoto } from '../services/filmstripStorage';
import type { FilmstripPhoto, Language } from '../types/portfolio';

interface TopFilmstripProps {
  photos: FilmstripPhoto[];
  visible: boolean;
  lang: Language;
}

const FilmFrameImage: React.FC<{
  src: string;
  alt: string;
}> = ({ src, alt }) => {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-amber-50/70 dark:bg-stone-800 text-stone-400 dark:text-stone-500 px-3 text-center">
        <ImageOff className="w-5 h-5" />
        <span className="text-[11px] font-medium line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      draggable={false}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
  );
};

export const TopFilmstrip: React.FC<TopFilmstripProps> = ({
  photos,
  visible,
  lang,
}) => {
  const t = TRANSLATIONS[lang];
  const [isTouched, setIsTouched] = React.useState(false);
  const [lightboxIndex, setLightboxIndex] = React.useState<number | null>(null);

  const orderedPhotos = React.useMemo(
    () => [...photos].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
    [photos]
  );

  React.useEffect(() => {
    if (lightboxIndex === null) return;
    if (orderedPhotos.length === 0) {
      setLightboxIndex(null);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + orderedPhotos.length) % orderedPhotos.length
        );
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % orderedPhotos.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, orderedPhotos.length]);

  if (!visible || orderedPhotos.length === 0) {
    return null;
  }

  const durationSeconds = Math.max(24, orderedPhotos.length * 3.8);
  const activePhoto = lightboxIndex !== null ? orderedPhotos[lightboxIndex] : null;
  const activeLocalized = activePhoto ? localizeFilmstripPhoto(activePhoto, lang) : null;

  return (
    <>
      <section
        aria-label={t.filmstrip.regionLabel}
        className="w-full pt-3 sm:pt-4 pb-1"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5 px-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono-tabular uppercase tracking-wider text-stone-500 dark:text-stone-400">
              <Film className="w-3.5 h-3.5 text-orange-600 shrink-0" />
              <span>{t.filmstrip.stripHeading}</span>
              <span className="text-stone-400 dark:text-stone-500">
                · {orderedPhotos.length} {t.filmstrip.framesWord}
              </span>
            </div>
            <span className="hidden sm:inline text-[11px] text-stone-500 dark:text-stone-400">
              {t.filmstrip.pauseHint}
            </span>
          </div>

          <div
            className="filmstrip-viewport overflow-hidden rounded-2xl border filmstrip-celluloid shadow-xs select-none"
            onTouchStart={() => setIsTouched(true)}
            onTouchEnd={() => setIsTouched(false)}
            onTouchCancel={() => setIsTouched(false)}
          >
            <div
              className="filmstrip-track"
              data-paused={isTouched || lightboxIndex !== null ? 'true' : 'false'}
              style={{ animationDuration: `${durationSeconds}s` }}
            >
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex flex-col shrink-0"
                >
                  {/* Top 35mm Sprocket Perforation Border */}
                  <div className="filmstrip-sprocket-row w-full border-b border-amber-300/45 dark:border-amber-500/20" />

                  {/* Consecutive Photo Frames */}
                  <div className="flex items-stretch gap-3 sm:gap-4 px-2 sm:px-2.5 py-2.5">
                    {orderedPhotos.map((photo, index) => {
                      const localized = localizeFilmstripPhoto(photo, lang);
                      const frameCode = String(index + 1).padStart(2, '0');
                      return (
                        <button
                          key={`${dupIndex}_${photo.id}`}
                          type="button"
                          tabIndex={dupIndex === 1 ? -1 : 0}
                          aria-label={`${t.filmstrip.openLightboxPrefix} ${localized.title}`}
                          onClick={() => setLightboxIndex(index)}
                          className="group relative shrink-0 w-44 h-28 sm:w-52 sm:h-32 md:w-56 md:h-36 rounded-lg overflow-hidden border border-amber-300/65 dark:border-stone-700 bg-white dark:bg-stone-900 shadow-xs cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-600 text-left"
                        >
                          <FilmFrameImage src={photo.imageUrl} alt={localized.title} />

                          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/10 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-2.5">
                            <div className="flex items-center justify-between text-[10px] font-mono-tabular text-amber-200">
                              <span>{frameCode}A</span>
                              <Maximize2 className="w-3.5 h-3.5" />
                            </div>
                            <p className="text-xs font-medium text-white line-clamp-1">
                              {localized.title}
                            </p>
                          </div>

                          <span className="pointer-events-none absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-stone-950/60 text-[10px] font-mono-tabular text-amber-100 group-hover:opacity-0 transition-opacity">
                            {frameCode}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Bottom 35mm Sprocket Perforation Border */}
                  <div className="filmstrip-sprocket-row w-full border-t border-amber-300/45 dark:border-amber-500/20" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && activeLocalized && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLocalized.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-stone-950/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            aria-label={t.common.close}
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {orderedPhotos.length > 1 && (
            <>
              <button
                type="button"
                aria-label={t.common.previous}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + orderedPhotos.length) % orderedPhotos.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                aria-label={t.common.next}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % orderedPhotos.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-4 text-center"
          >
            <div className="relative rounded-2xl overflow-hidden border border-amber-200/20 bg-stone-900 shadow-2xl max-h-[76vh] flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activeLocalized.title}
                referrerPolicy="no-referrer"
                className="max-h-[76vh] max-w-full object-contain"
              />
            </div>

            <div className="max-w-xl space-y-1 px-2">
              <div className="text-xs font-mono-tabular text-amber-300">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(orderedPhotos.length).padStart(2, '0')}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {activeLocalized.title}
              </h3>
              {activeLocalized.caption && (
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {activeLocalized.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
