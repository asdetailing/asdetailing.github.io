import type { CSSProperties, ReactNode } from 'react';

/**
 * BorderBeam — луч, бегущий по рамке карточки.
 * Работает через conic-gradient, обрезанный по border-box (mask-composite),
 * поэтому не влияет на контент и корректно скругляет углы.
 *
 * Слот под 21st.dev: замените реализацию луча, API сохраните.
 */
interface BorderBeamProps {
  children: ReactNode;
  className?: string;
  /** Длительность оборота, сек */
  duration?: number;
  /** Толщина линии, px */
  width?: number;
  colorFrom?: string;
  colorTo?: string;
  /** Задержка старта, сек */
  delay?: number;
  /** Всегда включён (по умолчанию — только при hover) */
  alwaysOn?: boolean;
}

export default function BorderBeam({
  children,
  className = '',
  duration = 7,
  width = 1.5,
  colorFrom = '#F59E0B',
  colorTo = 'rgba(245,158,11,0)',
  delay = 0,
  alwaysOn = false,
}: BorderBeamProps) {
  const beamStyle: CSSProperties = {
    padding: `${width}px`,
    background: `conic-gradient(from var(--beam-angle, 0deg), transparent 0deg, transparent 300deg, ${colorFrom} 340deg, ${colorTo} 360deg)`,
    WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
    WebkitMaskComposite: 'xor',
    mask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
    maskComposite: 'exclude',
    animation: `border-beam-spin ${duration}s linear infinite`,
    animationDelay: `${delay}s`,
    animationPlayState: 'running',
  };

  return (
    <div className={`group/beam relative rounded-[inherit] ${className}`}>
      <style>{`
        @property --beam-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        @keyframes border-beam-spin {
          to { --beam-angle: 360deg; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={beamStyle}
        className={`pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-500 ${
          alwaysOn ? 'opacity-100' : 'opacity-0 group-hover/beam:opacity-100'
        }`}
      />
      {children}
    </div>
  );
}
