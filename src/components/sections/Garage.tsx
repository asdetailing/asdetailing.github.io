import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Sparkles } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { RISK_ZONES } from '../../data/services';

const HINTS = [
  { icon: ShieldCheck, title: 'Гарантия 5 лет', text: 'На полиуретан — по договору, без «звёздочек»' },
  { icon: Clock, title: 'Сроки', text: 'Зоны риска — 1–2 дня, полная оклейка — 5–7 дней' },
  { icon: Sparkles, title: 'Материалы', text: 'Llumar, SunTek, Krytex — держим в наличии' },
];

export default function Garage() {
  return (
    <section id="garage" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Зоны риска"
              title={
                <>
                  Что закрываем
                  <br />
                  плёнкой
                </>
              }
              description="Полиуретан ставим на элементы, которые первыми получают сколы и потёртости. Ниже — базовый набор; остальное добираем по состоянию кузова на осмотре."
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
            <div className="glass relative overflow-hidden rounded-[1.75rem] p-6 sm:p-9">
              <div className="grid gap-6 sm:grid-cols-[1.1fr_0.9fr] sm:items-center">
                <div>
                  <p className="eyebrow">
                    <span className="h-px w-6 bg-amber/70" />
                    Как работаем
                  </p>
                  <h3 className="mt-4 text-[clamp(1.5rem,3vw,2.1rem)] font-semibold leading-tight text-white">
                    Закрытый бокс на Киевской
                  </h3>
                  <p className="mt-3 max-w-md text-[13px] leading-relaxed text-white/50">
                    Машину принимаем по осмотру: фиксируем состояние кузова,
                    согласуем набор элементов и только потом режем плёнку.
                    Работаем без спешки и без «пакетов вслепую».
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {RISK_ZONES.map((zone) => (
                      <li
                        key={zone}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[12px] text-white/60"
                      >
                        {zone}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">
                    Материалы
                  </p>
                  <p className="mt-2 text-[15px] font-semibold text-white">
                    Llumar · SunTek · Krytex
                  </p>
                  <div className="mt-4 hairline" />
                  <p className="mt-4 text-[12.5px] leading-relaxed text-white/45">
                    Гарантия на плёнку — до 5 лет. Сроки: зоны риска — 1–2 дня,
                    полная оклейка — 5–7 дней.
                  </p>
                  <a
                    href="#calculator"
                    className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-semibold text-amber"
                  >
                    Посчитать оклейку <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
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
                  <ShieldCheck size={12} className="text-amber/70" /> Приёмка по осмотру
                </p>
                <p className="mt-2 text-[12px] leading-relaxed text-white/45">
                  Приезжаете на Киевскую — смотрим кузов, показываем образцы плёнки
                  и фиксируем смету до начала работ. Цена не меняется по ходу.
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
