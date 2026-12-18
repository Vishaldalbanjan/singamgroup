import React from 'react';

/**
 * Singam Groups Royal Logo Component
 * - Displays the corporate lion emblem (customizable via site_settings.logo_url)
 * - Displays brand name in distinguished Royal Serif (Cinzel)
 */
export default function Logo({
  variant = 'light', // 'light' (for white/grey bg) or 'dark' (for dark bg)
  size = 'default',  // 'small', 'default', 'large'
  brandName = 'Singam Groups',
  logoUrl = '/images/singam-lion-logo.jpg',
  className = '',
}) {
  const isDark = variant === 'dark';

  const avatarSizes = {
    small: 'w-9 h-9',
    default: 'w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12',
    large: 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20',
  };

  const titleSizes = {
    small: 'text-base sm:text-lg',
    default: 'text-[13px] sm:text-lg lg:text-xl',
    large: 'text-2xl sm:text-3xl md:text-4xl',
  };

  const parts = (brandName || 'Singam Groups').trim().split(/\s+/);
  const firstWord = (parts[0] || 'SINGAM').toUpperCase();
  const restWords = parts.slice(1).join(' ').toUpperCase();

  return (
    <div className={`flex items-center gap-1.5 sm:gap-2.5 select-none group cursor-pointer ${className}`}>
      {/* Real Lion Emblem Icon in Royal Gold Bezel */}
      <div
        className={`relative flex-shrink-0 ${avatarSizes[size]} rounded-full p-[2px] bg-gradient-to-tr from-[#996515] via-[#D4AF37] to-[#FFE082] shadow-md transition-transform duration-300 group-hover:scale-105`}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#241A10] flex items-center justify-center">
          <img
            src={logoUrl || '/images/singam-lion-logo.jpg'}
            alt={`${brandName} Emblem`}
            onError={(e) => {
              e.currentTarget.src = '/images/singam-lion-logo.jpg';
            }}
            className="w-full h-full object-cover scale-110 filter contrast-110 brightness-105"
          />
        </div>
      </div>

      {/* Royal Conglomerate Typography (Cinzel Classical Royal Serif) */}
      <div className="flex items-center tracking-[0.04em] sm:tracking-[0.08em] xl:tracking-[0.12em] font-royal font-black leading-none whitespace-nowrap">
        <span
          className={`transition-colors ${
            isDark ? 'text-white drop-shadow-sm' : 'text-[#0B1F3A] hover:text-black'
          } ${titleSizes[size]}`}
        >
          {firstWord}
        </span>
        {restWords && (
          <span
            className={`ml-1 sm:ml-1.5 font-royal font-extrabold text-[#D4AF37] tracking-[0.04em] sm:tracking-[0.08em] xl:tracking-[0.14em] ${titleSizes[size]}`}
          >
            {restWords}
          </span>
        )}
      </div>
    </div>
  );
}
