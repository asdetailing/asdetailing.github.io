import { Clock, MapPin, MessageCircle, Navigation, Phone, Train } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import ShimmerButton from '../ui/ShimmerButton';
import Spotlight from '../ui/Spotlight';
import { CONTACTS } from '../../data/services';
import { telHref } from '../../lib/format';

const WHATSAPP_HELLO = `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(
  'Здравствуйте! Пишу с сайта AS Detailing — хочу узнать про свободное время для записи.',
)}`;

const ROWS = [
  {
    icon: MapPin,
    label: 'Адрес',
    value: CONTACTS.address,
    sub: `${CONTACTS.city} · м. ${CONTACTS.metro}`,
  },
  {
    icon: Phone,
    label: 'Телефон',
    value: CONTACTS.phoneDisplay,
    sub: 'Звонки и WhatsApp в рабочие часы',
    href: telHref(CONTACTS.phoneRaw),
  },
  {
    icon: Clock,
    label: 'График',
    value: CONTACTS.hours,
    sub: 'Приём автомобилей по записи',
  },
  {
    icon: Train,
    label: 'Как добраться',
    value: `м. ${CONTACTS.metro}`,
    sub: 'Киевский вокзал — пешком',
  },
];

export default function Contacts() {
  return (
    <section id="contacts" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Контакты"
              title={
                <>
                  Приезжайте
                  <br />
                  на Киевскую
                </>
              }
              description="Детейлинг-центр AS Detailing в Москве. Запишитесь заранее — бокс занимают под конкретный автомобиль и состав работ."
            />

            <div className="mt-9 space-y-3">
              {ROWS.map(({ icon: Icon, label, value, sub, href }) => (
                <div key={label} className="glass-soft flex items-center gap-4 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-amber">
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-white/30">{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className="num block truncate text-[14.5px] font-semibold text-white transition-colors hover:text-amber"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="block truncate text-[14.5px] font-semibold text-white">{value}</p>
                    )}
                    <p className="mt-0.5 truncate text-[11.5px] text-white/35">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ShimmerButton href={WHATSAPP_HELLO}>
                <MessageCircle size={16} />
                Написать в WhatsApp
              </ShimmerButton>
              <a
                href={telHref(CONTACTS.phoneRaw)}
                className="btn-base border border-white/15 bg-white/[0.03] px-6 py-3.5 text-[13px] uppercase tracking-[0.14em] text-white/85 hover:border-white/30 hover:bg-white/[0.07]"
              >
                <Phone size={15} />
                Позвонить
              </a>
            </div>
          </Reveal>

          {/* Карта-заглушка: честный адрес и кнопка на Яндекс.Карты вместо встроенной карты */}
          <Reveal delay={0.1}>
            <Spotlight className="rounded-3xl" size={520}>
              <div className="glass relative overflow-hidden rounded-3xl">
                <div className="relative h-[300px] overflow-hidden bg-[#0C0E11] sm:h-[380px]">
                  {/* Декоративная сетка улиц */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-grid-faint bg-[size:38px_38px] opacity-70"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-[46%] h-[2px] w-[140%] -translate-x-1/2 -rotate-[18deg] bg-gradient-to-r from-transparent via-white/15 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-[30%] top-0 h-[140%] w-[2px] -rotate-[14deg] bg-gradient-to-b from-transparent via-white/10 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute right-[22%] top-0 h-[140%] w-[2px] rotate-[9deg] bg-gradient-to-b from-transparent via-amber/20 to-transparent"
                  />

                  {/* Метка */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-full border border-amber/50 bg-amber/15 text-amber shadow-glow">
                      <MapPin size={20} />
                      <span className="absolute inset-0 animate-ping rounded-full border border-amber/30" />
                    </span>
                    <p className="mt-3 whitespace-nowrap text-[13px] font-semibold text-white">
                      {CONTACTS.brand}
                    </p>
                    <p className="mt-0.5 whitespace-nowrap text-[11.5px] text-white/45">
                      {CONTACTS.address}
                    </p>
                  </div>

                  <p className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.2em] text-white/20">
                    Схема · не масштаб
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[12.5px] font-semibold text-white">{CONTACTS.addressFull}</p>
                    <p className="mt-0.5 text-[11.5px] text-white/35">
                      {CONTACTS.hours} · м. {CONTACTS.metro}
                    </p>
                  </div>
                  <a
                    href={CONTACTS.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-base shrink-0 border border-white/15 bg-white/[0.04] px-5 py-2.5 text-[12px] uppercase tracking-[0.12em] text-white/80 hover:border-amber/50 hover:text-amber"
                  >
                    <Navigation size={14} />
                    Открыть в картах
                  </a>
                </div>
              </div>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
