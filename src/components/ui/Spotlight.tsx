import { useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * Spotlight — «прожектор», следующий за курсором.
 * Оборачивает контент и подсвечивает область под мышью.
 *
 * Слот под компонент с 21st.dev: замените тело <Spotlight /> на свой,
 * сохранив пропсы (children + className).
 */
interface SpotlightProps {
  children: ReactNode;
  className?: string;
  /** Радиус свечения, px */
  size?: number;
  /** Цвет свечения (любой CSS-цвет) */
  color?: string;
}

export default function Spotlight({
  children,
  className = '',
  size = 460,
  color = 'rgba(245,158,11,0.16)',
}: SpotlightProps) {
  const ref = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    const layer = overlay.current;
    if (!el || !layer) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    layer.style.setProperty('--x', `${x}px`);
    layer.style.setProperty('--y', `${y}px`);
    layer.style.opacity = '1';
  };

  const handleLeave = () => {
    if (overlay.current) overlay.current.style.opacity = '0';
  };

  const layerStyle: CSSProperties = {
    opacity: 0,
    transition: 'opacity 320ms ease',
    background: `radial-gradient(${size}px circle at var(--x, 50%) var(--y, 0%), ${color}, transparent 70%)`,
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`group/spotlight relative ${className}`}
    >
      <div
        ref={overlay}
        aria-hidden="true"
        style={layerStyle}
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit]"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
