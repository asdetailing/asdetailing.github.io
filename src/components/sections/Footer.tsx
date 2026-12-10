import { MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { CONTACTS, SERVICES } from '../../data/services';
import { telHref } from '../../lib/format';

/** Липкая мобильная панель: звонок + WhatsApp */
export function MobileCallBar() {
  const whatsapp = `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(
    'Здравствуйте! Пишу с сайта AS Detailing.',
  )}`;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2.5 backdrop-blur-xl sm:hidden">
      <div className="flex gap-2.5">
        <a
          href={telHref(CONTACTS.phoneRaw)}
          className="btn-base flex-1 bg-amber px-4 py-3 text-[12px] uppercase tracking-[0.12em] text-ink"
        >
          <Phone size={15} />
          Позвонить
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-base flex-1 border border-white/15 bg-white/[0.05] px-4 py-3 text-[12px] uppercase tracking-[0.12em] text-white"
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 pb-24 pt-14 sm:pb-10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-amber/40 bg-amber/10 font-display text-[14px] font-bold text-amber">
                AS
              </span>
              <span className="font-display text-[15px] font-semibold tracking-tight text-white">
                AS Detailing
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[12.5px] leading-relaxed text-white/40">
              Детейлинг-центр в Москве. Защита кузова полиуретаном, керамика, полировка,
              химчистка салона и антихром.
            </p>
            <p className="mt-4 flex items-center gap-2 text-[11.5px] text-white/30">
              <ShieldCheck size={13} className="text-amber/70" />
              Гарантия на плёнку до 5 лет
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/30">Услуги</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[12.5px] text-white/50 transition-colors hover:text-amber"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/30">Навигация</p>
            <ul className="mt-4 space-y-2.5">
              {[
                ['#garage', 'Зоны риска'],
                ['#calculator', 'Калькулятор'],
                ['#trust', 'Гарантии'],
                ['#contacts', 'Контакты'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-[12.5px] text-white/50 transition-colors hover:text-amber"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-white/30">Контакты</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={telHref(CONTACTS.phoneRaw)}
                  className="num flex items-center gap-2 text-[13px] font-semibold text-white transition-colors hover:text-amber"
                >
                  <Phone size={13} className="text-amber/70" />
                  {CONTACTS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2 text-[12.5px] leading-relaxed text-white/50">
                <MapPin size={13} className="mt-0.5 shrink-0 text-amber/70" />
                {CONTACTS.addressFull}
              </li>
              <li className="text-[12px] text-white/30">{CONTACTS.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 hairline" />

        <div className="mt-6 flex flex-col gap-3 text-[11px] text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {CONTACTS.brand}. {CONTACTS.addressFull}
          </p>
          <p>
            Цены на сайте не являются публичной офертой. Итоговая стоимость — после осмотра
            автомобиля.
          </p>
        </div>
      </div>
    </footer>
  );
}
