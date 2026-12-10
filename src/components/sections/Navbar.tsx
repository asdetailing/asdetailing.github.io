import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { CONTACTS } from '../../data/services';
import { telHref } from '../../lib/format';

const NAV = [
  { href: '#garage', label: 'Зоны риска' },
  { href: '#services', label: 'Услуги' },
  { href: '#calculator', label: 'Калькулятор' },
  { href: '#trust', label: 'Гарантии' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:h-[74px] lg:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="AS Detailing — на главную">
          <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-amber/40 bg-amber/10">
            <span className="font-display text-[15px] font-bold tracking-tight text-amber">AS</span>
            <span className="absolute inset-0 rounded-xl shadow-glow opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[15px] font-semibold tracking-tight text-white">
              AS Detailing
            </span>
            <span className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-white/35">
              Киевская · Москва
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-white/55 transition-colors hover:bg-white/5 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref(CONTACTS.phoneRaw)}
            className="hidden items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-[13px] font-semibold text-white/80 transition-colors hover:border-amber/50 hover:text-amber sm:inline-flex"
          >
            <Phone size={14} />
            <span className="num">{CONTACTS.phoneDisplay}</span>
          </a>
          <a
            href="#calculator"
            className="hidden rounded-full bg-amber px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.12em] text-ink transition-colors hover:bg-amber-glow sm:inline-flex"
          >
            Расчёт
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/80 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden"
            aria-label="Мобильная навигация"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={telHref(CONTACTS.phoneRaw)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full border border-white/12 px-4 py-3 text-sm font-semibold text-white"
              >
                <Phone size={15} />
                <span className="num">{CONTACTS.phoneDisplay}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
