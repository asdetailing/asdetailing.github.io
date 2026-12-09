import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * CoverflowCarousel — карусель с эффектом coverflow:
 * активная карточка по центру, соседние уменьшены, повёрнуты и притушены.
 *
 * Слот под 21st.dev: подмените transform-логику на свой компонент,
 * сохранив API items / renderItem / className.
 */
export interface CoverflowCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number, isActive: boolean) => ReactNode;
  className?: string;
  /** Шаг между карточками в % ширины */
  gap?: number;
  ariaLabel?: string;
}

export default function CoverflowCarousel<T>({
  items,
  renderItem,
  className = '',
  gap = 58,
  ariaLabel = 'Карусель',
}: CoverflowCarouselProps<T>) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<number | null>(null);

  const total = items.length;

  const go = useCallback(
    (next: number) => {
      setActive(((next % total) + total) % total);
    },
    [total],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') go(active + 1);
      if (event.key === 'ArrowLeft') go(active - 1);
    };
    const node = trackRef.current;
    node?.addEventListener('keydown', onKey);
    return () => node?.removeEventListener('keydown', onKey);
  }, [active, go]);

  const onTouchStart = (event: React.TouchEvent) => {
    touchStart.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    if (start === null) return;
    const end = event.changedTouches[0]?.clientX ?? start;
    const delta = end - start;
    if (Math.abs(delta) > 48) go(active + (delta < 0 ? 1 : -1));
    touchStart.current = null;
  };

  return (
    <div className={`relative ${className}`} aria-roledescription="carousel" aria-label={ariaLabel}>
      <div
        ref={trackRef}
        tabIndex={0}
        role="listbox"
        aria-label={ariaLabel}
        className="relative h-[460px] select-none overflow-hidden sm:h-[500px]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Мягкое затемнение по краям, чтобы карточки «уходили в тень» */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28" />

        {items.map((item, index) => {
          // Короткий путь по кругу: -2..+2
          let offset = index - active;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;

          const isActive = offset === 0;
          const abs = Math.abs(offset);
          const hidden = abs > 2;

          const style: React.CSSProperties = {
            transform: `translate(-50%, -50%) translateX(${offset * gap}%) rotateY(${offset * -22}deg) scale(${isActive ? 1 : abs === 1 ? 0.82 : 0.68})`,
            opacity: hidden ? 0 : abs === 0 ? 1 : abs === 1 ? 0.55 : 0.24,
            zIndex: 10 - abs,
            filter: isActive ? 'none' : 'saturate(0.55)',
            pointerEvents: hidden ? 'none' : 'auto',
            transition: 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 620ms ease, filter 620ms ease',
          };

          return (
            <div
              key={index}
              role="option"
              aria-selected={isActive}
              aria-hidden={hidden}
              style={style}
              onClick={() => (isActive ? undefined : go(index))}
              className={`absolute left-1/2 top-1/2 w-[86%] max-w-[420px] [transform-style:preserve-3d] sm:w-[62%] ${
                hidden ? '' : 'cursor-pointer'
              } ${isActive ? 'cursor-default' : ''}`}
            >
              {renderItem(item, index, isActive)}
            </div>
          );
        })}
      </div>

      <div className="relative z-30 mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(active - 1)}
          aria-label="Предыдущая услуга"
          className="btn-base h-11 w-11 rounded-full border border-white/12 bg-white/[0.04] text-white/70 hover:border-amber/50 hover:text-amber"
        >
          <ChevronLeft size={18} />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Слайды">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={`Слайд ${index + 1}`}
              onClick={() => go(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? 'w-7 bg-amber' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(active + 1)}
          aria-label="Следующая услуга"
          className="btn-base h-11 w-11 rounded-full border border-white/12 bg-white/[0.04] text-white/70 hover:border-amber/50 hover:text-amber"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
