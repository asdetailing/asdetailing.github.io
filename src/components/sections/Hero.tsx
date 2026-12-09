import { motion } from 'framer-motion';
import { ArrowRight, MapPin, ShieldCheck, Sparkles, Star } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import ShimmerButton from '../ui/ShimmerButton';
import Spotlight from '../ui/Spotlight';
import { CONTACTS } from '../../data/services';
import { telHref } from '../../lib/format';

// Сцену в hero грузим только на широких экранах: на телефоне полноценная
// 3D-студия находится отдельной секцией ниже.
const CarStage = lazy(() => import('../3d/CarStage'));

function StageFallback() {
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

const STATS = [
  { value: '5.0', label: 'рейтинг на картах', icon: Star },
  { value: 'до 5 лет', label: 'гарантия на плёнку', icon: ShieldCheck },
  { value: '3', label: 'бренда плёнки', icon: Sparkles },
];

export default function Hero() {
  const wideScreen = useMediaQuery('(min-width: 1024px)');

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28 lg:pt-32">
      {/* Фоновая сетка + тёплое свечение сверху */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-faint bg-[size:64px_64px] opacity-[0.5] mask-fade-b"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-amber/10 blur-[140px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-6 lg:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber shadow-[0_0_10px_2px_rgba(245,158,11,0.55)]" />
              Детейлинг-центр · {CONTACTS.city}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber/80">
              <Star size={12} className="fill-amber text-amber" />
              5.0 на картах
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-[clamp(2.6rem,6.6vw,4.6rem)] font-semibold leading-[0.94] tracking-tightest"
          >
            Защита кузова,
            <br />
            которую видно
            <br />
            <span className="text-amber">только в отражении</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base"
          >
            Полиуретан Llumar, SunTek и Krytex, полировка с керамикой, детейлинг-химчистка
            и антихром. Работаем в закрытом боксе на Киевской — с гарантией до 5 лет
            и скидкой 10% при онлайн-записи.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <ShimmerButton href="#calculator">
              Рассчитать стоимость
              <ArrowRight size={16} />
            </ShimmerButton>
            <a
              href={telHref(CONTACTS.phoneRaw)}
              className="btn-base border border-white/15 bg-white/[0.03] px-7 py-3.5 text-[13px] uppercase tracking-[0.14em] text-white/85 hover:border-white/30 hover:bg-white/[0.07]"
            >
              <span className="num">{CONTACTS.phoneDisplay}</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-white/40"
          >
            <MapPin size={13} className="text-amber/70" />
            <span>{CONTACTS.addressFull}</span>
            <span className="hidden text-white/15 sm:inline">·</span>
            <span>{CONTACTS.hours}</span>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6"
          >
            {STATS.map(({ value, label, icon: Icon }) => (
              <div key={label}>
                <dt className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-white/35">
                  <Icon size={11} className="text-amber/70" />
                  <span className="truncate">{label}</span>
                </dt>
                <dd className="num mt-2 text-xl font-semibold text-white sm:text-2xl">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* 3D-сцена */}
        <div className="relative">
          <Spotlight className="rounded-[2rem]" size={560} color="rgba(245,158,11,0.14)">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent">
              {wideScreen ? (
                <Suspense fallback={<StageFallback />}>
                  <CarStage />
                </Suspense>
              ) : (
                <StageFallback />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
            </div>
          </Spotlight>

          {/* Подпись-плашка поверх сцены */}
          <div className="pointer-events-none absolute -bottom-4 right-4 hidden rounded-2xl border border-white/10 bg-ink/85 px-4 py-3 backdrop-blur-xl sm:block">
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/35">Зоны риска</p>
            <p className="mt-1 text-[13px] font-semibold text-white">
              Бампер · капот · крылья · пороги
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
