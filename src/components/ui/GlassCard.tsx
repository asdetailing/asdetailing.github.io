import type { ReactNode } from 'react';

/**
 * GlassCard — базовый «стеклянный» контейнер стиля Stealth Luxury.
 */
interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Мягкий внутренний блик сверху */
  glow?: boolean;
  as?: 'div' | 'article' | 'section' | 'li';
}

export default function GlassCard({
  children,
  className = '',
  glow = false,
  as: Tag = 'div',
}: GlassCardProps) {
  return (
    <Tag className={`glass overflow-hidden ${className}`}>
      {glow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-amber-sheen opacity-70"
        />
      )}
      {children}
    </Tag>
  );
}
