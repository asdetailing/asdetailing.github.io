import { AnimatePresence, motion } from 'framer-motion';
import {
  Armchair,
  BadgePercent,
  CarFront,
  Check,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Wand2,
  type LucideIcon,
} from 'lucide-react';
import BorderBeam from '../ui/BorderBeam';
import GlassCard from '../ui/GlassCard';
import NumberTicker from '../ui/NumberTicker';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ShimmerButton from '../ui/ShimmerButton';
import { buildWhatsAppMessage, useCalculatorContext } from '../../hooks/useCalculator';
import { CAR_CLASSES, CONTACTS, ONLINE_DISCOUNT, SERVICES, type Service } from '../../data/services';
import { formatNumber, roundTo500, telHref } from '../../lib/format';

const ICONS: Record<Service['icon'], LucideIcon> = {
  Shield,
  CarFront,
  Sparkles,
  Armchair,
  Wand2,
};

export default function Calculator() {
  const {
    carClassId,
    setCarClassId,
    carClass,
    selected,
    toggleService,
    onlineBooking,
    setOnlineBooking,
    result,
  } = useCalculatorContext();

  const whatsappHref = `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(
    buildWhatsAppMessage(result),
  )}`;

  return (
    <section id="calculator" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-[420px] max-w-4xl rounded-full bg-amber/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Калькулятор"
            title={
              <>
                Соберите смету
                <br />
                за 30 секунд
              </>
            }
            description="Выберите услуги и класс автомобиля — сумма пересчитается сразу. Скидка 10% применяется при онлайн-записи через WhatsApp."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Левая колонка — выбор */}
          <div className="space-y-5">
            <Reveal>
              <GlassCard className="p-5 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[15px] font-semibold text-white">1. Класс автомобиля</h3>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-white/30">
                    Коэффициент
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {CAR_CLASSES.map((item) => {
                    const active = item.id === carClassId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCarClassId(item.id)}
                        aria-pressed={active}
                        className={`relative overflow-hidden rounded-2xl border px-3.5 py-4 text-left transition-all duration-300 ${
                          active
                            ? 'border-amber/60 bg-amber/10 shadow-[0_0_30px_-12px_rgba(245,158,11,0.6)]'
                            : 'border-white/10 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.05]'
                        }`}
                      >
                        <span
                          className={`block text-[13.5px] font-semibold ${
                            active ? 'text-amber' : 'text-white/85'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 block text-[10.5px] leading-tight text-white/35">
                          {item.hint}
                        </span>
                        <span className="num mt-2 block text-[10.5px] text-white/25">
                          ×{item.multiplier.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.06}>
              <GlassCard className="p-5 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[15px] font-semibold text-white">2. Услуги</h3>
                  <span className="num text-[11px] text-white/30">
                    выбрано {selected.length} из {SERVICES.length}
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {SERVICES.map((service) => {
                    const Icon = ICONS[service.icon];
                    const active = selected.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => toggleService(service.id)}
                        aria-pressed={active}
                        className={`group flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                          active
                            ? 'border-amber/45 bg-amber/[0.08]'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.045]'
                        }`}
                      >
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors ${
                            active
                              ? 'border-amber/40 bg-amber/15 text-amber'
                              : 'border-white/10 bg-white/[0.04] text-white/45'
                          }`}
                        >
                          <Icon size={15} />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13px] font-medium text-white/90">
                            {service.title}
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-white/35">
                            {service.duration} · {service.materials[0]}
                          </span>
                        </span>

                        <span className="num shrink-0 text-[13px] font-semibold text-white/75">
                          от {formatNumber(roundTo500(service.priceFrom * carClass.multiplier))} ₽
                        </span>

                        <span
                          className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all ${
                            active
                              ? 'border-amber bg-amber text-ink'
                              : 'border-white/15 text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          <Check size={13} strokeWidth={3} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                <label className="mt-4 flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5">
                  <span className="flex items-center gap-2.5">
                    <BadgePercent size={16} className="text-amber" />
                    <span>
                      <span className="block text-[13px] font-medium text-white/90">
                        Онлайн-запись
                      </span>
                      <span className="mt-0.5 block text-[11px] text-white/35">
                        Скидка {Math.round(ONLINE_DISCOUNT * 100)}% на все работы
                      </span>
                    </span>
                  </span>
                  <span
                    role="switch"
                    aria-checked={onlineBooking}
                    onClick={(event) => {
                      event.preventDefault();
                      setOnlineBooking(!onlineBooking);
                    }}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                      onlineBooking ? 'bg-amber' : 'bg-white/15'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        onlineBooking ? 'translate-x-[22px]' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </label>
              </GlassCard>
            </Reveal>
          </div>

          {/* Правая колонка — итог */}
          <Reveal delay={0.12}>
            <BorderBeam className="h-full rounded-3xl" duration={7} alwaysOn>
              <div
                id="estimate-summary"
                className="glass sticky top-24 flex h-full flex-col p-5 outline-none sm:p-7"
              >
                <p className="eyebrow">
                  <span className="h-px w-6 bg-amber/70" />
                  Итог
                </p>

                <div className="mt-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-white/30">
                    {carClass.label} · выбрано: {selected.length}
                  </p>
                  <p className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-[13px] font-medium text-white/40">от</span>
                    <NumberTicker
                      value={result.total}
                      suffix=" ₽"
                      className="text-[clamp(2.2rem,5vw,3rem)] font-semibold leading-none text-white"
                    />
                  </p>
                  {result.discount > 0 && (
                    <p className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
                      <span className="num text-white/35 line-through">
                        {formatNumber(result.subtotal)} ₽
                      </span>
                      <span className="rounded-full border border-amber/30 bg-amber/10 px-2.5 py-1 text-[11px] font-semibold text-amber">
                        −{formatNumber(result.discount)} ₽ за онлайн
                      </span>
                    </p>
                  )}
                </div>

                <div className="mt-5 hairline" />

                <div className="mt-4 flex-1">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {result.lines.length > 0 ? (
                      <motion.ul
                        key="lines"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-2.5"
                      >
                        {result.lines.map((line) => (
                          <motion.li
                            key={line.serviceId}
                            layout
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 8 }}
                            className="flex items-start justify-between gap-3"
                          >
                            <span className="text-[12.5px] leading-snug text-white/55">
                              {line.title}
                            </span>
                            <span className="num shrink-0 text-[12.5px] font-medium text-white/80">
                              {formatNumber(line.withClass)} ₽
                            </span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    ) : (
                      <motion.p
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="rounded-xl border border-dashed border-white/10 px-4 py-6 text-center text-[12.5px] text-white/35"
                      >
                        Выберите хотя бы одну услугу
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-5 space-y-2.5">
                  <ShimmerButton
                    href={whatsappHref}
                    className="w-full"
                    shimmer={selected.length > 0}
                  >
                    <MessageCircle size={16} />
                    Зафиксировать цену в WhatsApp
                  </ShimmerButton>

                  <a
                    href={telHref(CONTACTS.phoneRaw)}
                    className="btn-base w-full border border-white/12 bg-white/[0.03] px-5 py-3 text-[12.5px] uppercase tracking-[0.12em] text-white/75 hover:border-white/25 hover:text-white"
                  >
                    <Phone size={14} />
                    <span className="num">{CONTACTS.phoneDisplay}</span>
                  </a>

                  <p className="pt-1 text-center text-[10.5px] leading-relaxed text-white/25">
                    Расчёт предварительный. Финальную сумму мастер подтверждает после осмотра
                    автомобиля — до начала работ.
                  </p>
                </div>
              </div>
            </BorderBeam>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
