import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      <span className={`eyebrow ${centered ? 'justify-center' : ''}`}>
        <span className="h-px w-8 bg-amber/70" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.5rem)] font-semibold leading-[0.98] text-white">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/55 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
