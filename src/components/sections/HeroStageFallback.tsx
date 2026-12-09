/**
 * Заглушки 3D-сцены в hero.
 *
 * Сцена в первом экране грузится лениво и только на широких экранах.
 * На мобильных второй WebGL-контекст не поднимаем: вместо него —
 * каркасный SVG-силуэт авто в том же стиле (янтарные линии, подиум).
 */

export function StageFallback() {
  return (
    <div className="relative grid h-[420px] w-full place-items-center sm:h-[520px] lg:h-[600px]">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="h-10 w-10 animate-pulse rounded-full border border-amber/40 bg-amber/10" />
        <span className="text-[11px] uppercase tracking-[0.22em] text-white/30">
          Загрузка 3D-студии
        </span>
      </div>
    </div>
  );
}

/** Каркасный силуэт автомобиля — чистый SVG, без WebGL */
export function HeroCarSvg() {
  return (
    <svg viewBox="0 0 520 220" role="img" aria-label="Силуэт автомобиля" className="w-full">
      <defs>
        <linearGradient id="asBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B1F26" />
          <stop offset="100%" stopColor="#0B0D10" />
        </linearGradient>
        <radialGradient id="asFloor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="260" cy="186" rx="210" ry="26" fill="url(#asFloor)" />
      <ellipse cx="260" cy="180" rx="176" ry="12" fill="none" stroke="#F59E0B" strokeOpacity="0.45" />

      <path
        d="M96 158 C88 158 84 150 86 140 L90 122 C93 110 102 102 116 98 L152 88 L196 62 C206 55 216 52 230 52 L306 52 C322 52 332 56 344 66 L372 90 L414 100 C430 104 438 112 440 124 L442 142 C443 152 438 158 428 158 L400 158 C396 132 376 116 352 116 C328 116 308 132 304 158 L212 158 C208 132 188 116 164 116 C140 116 120 132 116 158 Z"
        fill="url(#asBody)"
        stroke="#F59E0B"
        strokeOpacity="0.55"
        strokeWidth="1.4"
      />
      <path
        d="M210 92 L246 66 L302 66 L330 92 Z"
        fill="#10151B"
        stroke="#FFFFFF"
        strokeOpacity="0.14"
      />
      <path d="M96 124 H440" stroke="#F59E0B" strokeOpacity="0.85" strokeDasharray="2 6" />

      {[164, 352].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="152" r="26" fill="#08090B" stroke="#F59E0B" strokeOpacity="0.5" />
          <circle cx={cx} cy="152" r="12" fill="#161A20" stroke="#F59E0B" strokeOpacity="0.7" />
        </g>
      ))}

      <rect x="424" y="118" width="14" height="6" rx="3" fill="#F7F1E3" fillOpacity="0.8" />
      <rect x="92" y="118" width="14" height="6" rx="3" fill="#F59E0B" />
    </svg>
  );
}

/** Мобильная версия: SVG-силуэт + подпись вместо WebGL-сцены */
export function MobileStageFallback() {
  return (
    <div className="grid h-[420px] place-items-center px-4 sm:h-[520px]">
      <div className="w-full max-w-md opacity-90">
        <HeroCarSvg />
        <p className="mt-2 text-center text-[11px] leading-relaxed text-white/30">
          Силуэт зон риска: бампер, капот, крылья, пороги.
          <br />
          Интерактивная 3D-студия — ниже на странице.
        </p>
      </div>
    </div>
  );
}
