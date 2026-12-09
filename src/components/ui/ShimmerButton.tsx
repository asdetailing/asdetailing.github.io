import type { ButtonHTMLAttributes, ReactNode } from 'react';

/**
 * ShimmerButton — кнопка со световым бликом, пробегающим по поверхности.
 *
 * Слот под 21st.dev: замените разметку/анимацию, сохранив API
 * (children, href?, onClick?, variant?, className?, ...rest).
 */
interface ShimmerButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  variant?: 'amber' | 'ghost';
  className?: string;
  /** Показать бегущий блик */
  shimmer?: boolean;
}

const base =
  'btn-base relative overflow-hidden px-7 py-3.5 text-[13px] uppercase tracking-[0.14em] whitespace-nowrap';

const variants: Record<NonNullable<ShimmerButtonProps['variant']>, string> = {
  amber:
    'bg-amber text-ink shadow-[0_14px_40px_-16px_rgba(245,158,11,0.75)] hover:bg-amber-glow hover:shadow-[0_18px_50px_-14px_rgba(245,158,11,0.85)]',
  ghost:
    'border border-white/15 bg-white/[0.04] text-white hover:border-white/30 hover:bg-white/[0.08]',
};

export default function ShimmerButton({
  children,
  href,
  variant = 'amber',
  className = '',
  shimmer = true,
  ...rest
}: ShimmerButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {shimmer && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <span className="absolute -inset-y-6 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/45 to-transparent blur-[2px]" />
        </span>
      )}
    </>
  );

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {inner}
    </button>
  );
}
