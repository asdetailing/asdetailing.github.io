import {
  Armchair,
  CarFront,
  Check,
  Clock3,
  Plus,
  Shield,
  Sparkles,
  Wand2,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { scrollToEstimate, useCalculatorContext } from '../../hooks/useCalculator';
import BorderBeam from '../ui/BorderBeam';
import CoverflowCarousel from '../ui/CoverflowCarousel';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import Spotlight from '../ui/Spotlight';
import { SERVICES, type Service } from '../../data/services';
import { formatNumber } from '../../lib/format';

/** Компактная кнопка «Добавить в цену» для сетки услуг и карусели */
function AddToEstimateButton({
  serviceId,
  title,
  className = '',
}: {
  serviceId: Service['id'];
  title: string;
  className?: string;
}) {
  const { addService, isSelected } = useCalculatorContext();
  const inEstimate = isSelected(serviceId);

  const handleAdd = () => {
    addService(serviceId);
    scrollToEstimate();
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      aria-label={`Добавить в цену: ${title}`}
      className={`btn-base mt-3 w-full px-4 py-2.5 text-[11.5px] uppercase tracking-[0.12em] ${
        inEstimate
          ? 'border border-amber/45 bg-amber/10 text-amber'
          : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-amber/50 hover:text-amber'
      } ${className}`}
    >
      {inEstimate ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
      {inEstimate ? 'В цене · перейти' : 'Добавить в цену'}
    </button>
  );
}

const ICONS: Record<Service['icon'], LucideIcon> = {
  Shield,
  CarFront,
  Sparkles,
  Armchair,
  Wand2,
};

function ServiceCard({ service, isActive }: { service: Service; isActive: boolean }) {
  const Icon = ICONS[service.icon];
  const { addService, isSelected } = useCalculatorContext();
  const inEstimate = isSelected(service.id);

  const handleAdd = () => {
    addService(service.id);
    scrollToEstimate();
  };

  return (
    <article
      className={`glass relative flex h-[452px] flex-col overflow-hidden p-6 transition-colors duration-500 sm:h-[468px] sm:p-7 ${
        isActive ? 'border-white/20' : ''
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-amber-sheen opacity-60"
      />

      <div className="flex items-start justify-between gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-amber/25 bg-amber/10 text-amber">
          <Icon size={20} />
        </span>
        {service.popular && (
          <span className="rounded-full border border-amber/30 bg-amber/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-amber">
            Выбирают чаще
          </span>
        )}
      </div>

      <h3 className="mt-6 text-[22px] font-semibold leading-[1.1] text-white">{service.title}</h3>
      <p className="mt-2 text-[13px] leading-relaxed text-white/45">{service.subtitle}</p>

      <ul className="mt-5 space-y-2">
        {service.includes.slice(0, 3).map((item) => (
          <li key={item} className="flex gap-2 text-[12.5px] leading-snug text-white/60">
            <Check size={13} className="mt-0.5 shrink-0 text-amber/80" />
            {item}
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t border-white/10 pt-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">Стоимость</p>
            <p className="num mt-1 text-[26px] font-semibold leading-none text-white">
              от {formatNumber(service.priceFrom)} ₽
            </p>
          </div>
          <div className="text-right">
            <p className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-[0.16em] text-white/30">
              <Clock3 size={11} /> Срок
            </p>
            <p className="mt-1 text-[12.5px] font-medium text-white/70">{service.duration}</p>
          </div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-white/35">
          <Layers size={11} className="text-amber/60" />
          {service.materials.join(' · ')}
        </p>

        {/* Добавление в смету: услуга уходит в калькулятор ниже + скролл к нему */}
        <button
          type="button"
          onClick={handleAdd}
          aria-label={`Добавить в цену: ${service.title}`}
          className={`btn-base mt-4 w-full px-4 py-2.5 text-[11.5px] uppercase tracking-[0.12em] transition-all ${
            inEstimate
              ? 'border border-amber/45 bg-amber/10 text-amber'
              : 'bg-amber text-ink hover:bg-amber-glow'
          }`}
        >
          {inEstimate ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={3} />}
          {inEstimate ? 'В цене · перейти' : 'Добавить в цену'}
        </button>
      </div>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Услуги"
            title={
              <>
                Пять направлений,
                <br />
                одно качество
              </>
            }
            description="Цены указаны «от» для седана. Финальную смету мастер согласует на осмотре автомобиля — без навязанных доплат в процессе работ."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        {/* Карусель coverflow — слот под 21st.dev */}
        <Reveal delay={0.1} className="mt-14">
          <CoverflowCarousel
            items={SERVICES}
            ariaLabel="Карусель услуг детейлинга"
            renderItem={(service, _index, isActive) => (
              <ServiceCard service={service} isActive={isActive} />
            )}
          />
        </Reveal>

        {/* Сетка всех услуг: подробно, для тех, кто не любит карусели */}
        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            return (
              <Reveal key={service.id} delay={0.05 * index}>
                <Spotlight className="h-full rounded-3xl">
                  <BorderBeam className="h-full rounded-3xl" duration={8 + index}>
                    <article className="glass flex h-full flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-amber">
                          <Icon size={17} />
                        </span>
                        <h3 className="text-[16px] font-semibold leading-tight text-white">
                          {service.title}
                        </h3>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {service.includes.map((item) => (
                          <li key={item} className="flex gap-2 text-[12.5px] leading-snug text-white/55">
                            <Check size={13} className="mt-0.5 shrink-0 text-amber/70" />
                            {item}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex items-end justify-between border-t border-white/10 pt-4">
                        <p className="num text-[20px] font-semibold text-white">
                          от {formatNumber(service.priceFrom)} ₽
                        </p>
                        <p className="text-[11px] text-white/35">{service.duration}</p>
                      </div>

                      <AddToEstimateButton serviceId={service.id} title={service.title} />
                    </article>
                  </BorderBeam>
                </Spotlight>
              </Reveal>
            );
          })}

          <Reveal delay={0.3}>
            <div className="glass flex h-full flex-col justify-between border-amber/25 bg-amber/[0.06] p-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-amber/80">Комплекс</p>
                <h3 className="mt-3 text-[19px] font-semibold leading-tight text-white">
                  Не знаете, что выбрать?
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/55">
                  Соберите свой набор в калькуляторе: цена пересчитается под класс авто,
                  а скидка 10% применится автоматически.
                </p>
              </div>
              <a
                href="#calculator"
                className="mt-6 inline-flex items-center justify-between gap-3 rounded-xl border border-amber/30 px-4 py-3 text-[13px] font-semibold text-amber transition-colors hover:bg-amber/10"
              >
                Открыть калькулятор <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
