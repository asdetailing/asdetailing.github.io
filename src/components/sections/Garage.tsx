import { useState } from 'react';
import { motion } from 'framer-motion';
import { Hand, Maximize2, MousePointerClick, Rotate3d } from 'lucide-react';
import CarStage from '../3d/CarStage';
import SafeRender from '../ui/SafeRender';
import { MobileStageFallback } from './HeroStageFallback';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import BorderBeam from '../ui/BorderBeam';
import { RISK_ZONES } from '../../data/services';

const HINTS = [
  { icon: Rotate3d, title: 'Вращение', text: 'Мышью или пальцем — полный оборот на 360°' },
  { icon: Maximize2, title: 'Зум', text: 'Колесо или щипок — до деталей кузова' },
  { icon: MousePointerClick, title: 'Без переходов', text: 'Сцена грузится сразу, без клика «запустить 3D»' },
];

export default function Garage() {
  const [fullscreen, setFullscreen] = useState(false);

  return (
    <section id="garage" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="3D-студия"
              title={
                <>
                  Рассмотрите кузов
                  <br />
                  до записи
                </>
              }
              description="Интерактивная студийная сцена: мягкий верхний свет, отражения на полу и подсвеченные зоны риска. Вращайте автомобиль, чтобы понять, какие элементы закрывает полиуретан."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {RISK_ZONES.map((zone) => (
                <span
                  key={zone}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[12px] text-white/55 transition-colors hover:border-amber/40 hover:text-amber"
                >
                  {zone}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
          <Reveal>
            <BorderBeam className="rounded-[1.75rem]" duration={9} alwaysOn>
              <div
                className={
                  fullscreen
                    ? 'fixed inset-0 z-40 bg-ink'
                    : 'glass relative overflow-hidden rounded-[1.75rem]'
                }
              >
                <SafeRender name="garage-3d" fallback={<MobileStageFallback />}>
                  <CarStage />
                </SafeRender>
                <button
                  type="button"
                  onClick={() => setFullscreen((v) => !v)}
                  className="absolute right-4 top-4 z-30 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-[12px] font-semibold text-white/80 backdrop-blur transition-colors hover:border-amber/50 hover:text-amber"
                >
                  {fullscreen ? 'Закрыть' : 'На весь экран'}
                </button>
              </div>
            </BorderBeam>
          </Reveal>

          <div className="flex flex-col gap-3">
            {HINTS.map((hint, index) => (
              <Reveal key={hint.title} delay={0.08 * index}>
                <div className="glass-soft flex items-start gap-3 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-amber/25 bg-amber/10 text-amber">
                    <hint.icon size={16} />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-white">{hint.title}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-white/45">{hint.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal delay={0.28}>
              <div className="glass-soft mt-1 p-4">
                <p className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-white/35">
                  <Hand size={12} className="text-amber/70" /> Мобильные жесты
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-white/45">
                  Одно касание и перетаскивание вращает модель, два пальца — масштаб.
                  Если включён режим экономии движения, авто-вращение отключается.
                </p>
              </div>
            </Reveal>

            <motion.a
              href="#calculator"
              whileHover={{ y: -2 }}
              className="mt-auto inline-flex items-center justify-between gap-3 rounded-2xl border border-amber/30 bg-amber/10 px-4 py-4 text-[13px] font-semibold text-amber"
            >
              Посчитать оклейку
              <span aria-hidden="true">→</span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
