import { Layers, MapPin, ShieldCheck, Star, type LucideIcon } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import Spotlight from '../ui/Spotlight';
import BorderBeam from '../ui/BorderBeam';
import { PROCESS_STEPS, TRUST_ITEMS } from '../../data/services';

const ICONS: Record<'ShieldCheck' | 'Layers' | 'Star' | 'MapPin', LucideIcon> = {
  ShieldCheck,
  Layers,
  Star,
  MapPin,
};

export default function Trust() {
  return (
    <section id="trust" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Гарантии"
            title={
              <>
                Доверие
                <br />
                без мелкого шрифта
              </>
            }
            description="Плёнка, материалы, отзывы и адрес — всё, что можно проверить до записи. Никаких стоковых фотографий «до/после»: честнее показать условия и процесс."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = ICONS[item.icon];
            return (
              <Reveal key={item.title} delay={0.06 * index}>
                <Spotlight className="h-full rounded-3xl" size={340}>
                  <BorderBeam className="h-full rounded-3xl" duration={9 + index}>
                    <div className="glass flex h-full flex-col p-6">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-amber/25 bg-amber/10 text-amber">
                        <Icon size={18} />
                      </span>
                      <h3 className="mt-5 text-[16px] font-semibold leading-snug text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-white/45">
                        {item.text}
                      </p>
                    </div>
                  </BorderBeam>
                </Spotlight>
              </Reveal>
            );
          })}
        </div>

        {/* Процесс работ */}
        <div className="mt-16">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="text-[clamp(1.4rem,2.6vw,2rem)] font-semibold text-white">
                Как проходит запись
              </h3>
              <p className="text-[12px] text-white/35">
                От заявки до выдачи — четыре шага, без сюрпризов по цене
              </p>
            </div>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={0.05 * index}>
                <div className="glass-soft relative h-full overflow-hidden p-5">
                  <span className="num absolute right-4 top-3 text-[42px] font-bold leading-none text-white/[0.05]">
                    {step.step}
                  </span>
                  <p className="num text-[11px] font-semibold tracking-[0.18em] text-amber/80">
                    {step.step}
                  </p>
                  <h4 className="mt-3 text-[15px] font-semibold text-white">{step.title}</h4>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
