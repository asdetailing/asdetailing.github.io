import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { formatNumber } from '../../lib/format';

/**
 * NumberTicker — плавный счётчик цифр.
 * Анимируется при попадании в viewport и при каждом изменении value.
 *
 * Слот под 21st.dev: замените внутреннюю анимацию на spring/ticker из библиотеки,
 * пропсы (value, prefix, suffix, className, decimals) сохраните.
 */
interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  decimals?: number;
  /** Длительность, мс */
  duration?: number;
}

export default function NumberTicker({
  value,
  prefix = '',
  suffix = '',
  className = '',
  decimals = 0,
  duration = 900,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: '-10% 0px -10% 0px' });
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) return;

    const from = fromRef.current;
    const to = value;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      // easeOutExpo — цифры «доезжают» до финального значения
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setDisplay(from + (to - from) * eased);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [value, inView, duration]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals).replace('.', ',')
      : formatNumber(display);

  return (
    <span ref={ref} className={`num ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
