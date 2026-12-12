import React from 'react';

export const MalePortraitAvatar: React.FC<{
  name: string;
  photoUrl?: string;
  sizeClass?: string;
}> = ({ name, photoUrl, sizeClass = 'w-24 h-24 sm:w-28 sm:h-28' }) => {
  const [imgFailed, setImgFailed] = React.useState(false);

  React.useEffect(() => {
    setImgFailed(false);
  }, [photoUrl]);

  if (photoUrl && !imgFailed) {
    return (
      <div
        className={`${sizeClass} rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-800 shrink-0 shadow-xs`}
      >
        <img
          src={photoUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-2xl overflow-hidden border border-orange-200/80 dark:border-orange-900/50 thunder-gradient-bg text-white flex items-center justify-center shrink-0 shadow-sm relative`}
      aria-label={name}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={name}
      >
        <defs>
          <linearGradient id="ekramulBg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF6B1A" />
            <stop offset="100%" stopColor="#C2410C" />
          </linearGradient>
        </defs>
        <rect width="120" height="120" fill="url(#ekramulBg)" />
        <circle cx="96" cy="24" r="22" fill="white" fillOpacity="0.08" />
        <circle cx="24" cy="100" r="26" fill="white" fillOpacity="0.06" />
        {/* Clean editorial male silhouette bust */}
        <path
          d="M28 116C28 95.0132 42.3269 80 60 80C77.6731 80 92 95.0132 92 116"
          fill="white"
          fillOpacity="0.92"
        />
        <path
          d="M52 80L60 92L68 80"
          stroke="#EA580C"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="52" y="65" width="16" height="16" rx="6" fill="#FED7AA" />
        <circle cx="60" cy="49" r="19" fill="#FFEDD5" />
        <path
          d="M41 47C41 34.8 49.5 27 60 27C71 27 79 34.8 79 47C77 40.5 70.5 37 60 37C50 37 43 40.5 41 47Z"
          fill="#1C1917"
        />
      </svg>
    </div>
  );
};
