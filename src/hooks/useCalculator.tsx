import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CAR_CLASSES, ONLINE_DISCOUNT, SERVICES, type CarClass, type ServiceId } from '../data/services';
import { formatNumber, roundTo500 } from '../lib/format';

export interface CalculatorLine {
  serviceId: ServiceId;
  title: string;
  base: number;
  withClass: number;
}

export interface CalculatorResult {
  lines: CalculatorLine[];
  subtotal: number;
  discount: number;
  total: number;
  selectedCount: number;
  carClass: CarClass;
  onlineDiscountPct: number;
}

export interface CalculatorApi {
  carClassId: CarClass['id'];
  setCarClassId: (id: CarClass['id']) => void;
  carClass: CarClass;
  selected: ServiceId[];
  toggleService: (id: ServiceId) => void;
  /** Добавить услугу, если её ещё нет в расчёте. Возвращает true, если услуга была добавлена */
  addService: (id: ServiceId) => boolean;
  isSelected: (id: ServiceId) => boolean;
  onlineBooking: boolean;
  setOnlineBooking: (value: boolean) => void;
  result: CalculatorResult;
}

const CalculatorContext = createContext<CalculatorApi | null>(null);

/**
 * CalculatorProvider — единое состояние расчёта для всей страницы.
 * Нужен, чтобы карточки услуг в карусели могли класть услугу в смету,
 * а калькулятор ниже — сразу показывать актуальную сумму.
 */
export function CalculatorProvider({
  children,
  initialCarClass = 'sedan',
}: {
  children: ReactNode;
  initialCarClass?: CarClass['id'];
}) {
  const [carClassId, setCarClassId] = useState<CarClass['id']>(initialCarClass);
  const [selected, setSelected] = useState<ServiceId[]>(['ppf-zones', 'polish-ceramic']);
  const [onlineBooking, setOnlineBooking] = useState(true);

  const carClass = useMemo(
    () => CAR_CLASSES.find((item) => item.id === carClassId) ?? CAR_CLASSES[0],
    [carClassId],
  );

  const result: CalculatorResult = useMemo(() => {
    const lines: CalculatorLine[] = SERVICES.filter((service) =>
      selected.includes(service.id),
    ).map((service) => {
      const withClass = roundTo500(service.priceFrom * carClass.multiplier);
      return { serviceId: service.id, title: service.title, base: service.priceFrom, withClass };
    });

    const subtotal = lines.reduce((sum, line) => sum + line.withClass, 0);
    const discount = onlineBooking ? Math.round((subtotal * ONLINE_DISCOUNT) / 100) * 100 : 0;

    return {
      lines,
      subtotal,
      discount,
      total: Math.max(0, subtotal - discount),
      selectedCount: lines.length,
      carClass,
      onlineDiscountPct: Math.round(ONLINE_DISCOUNT * 100),
    };
  }, [selected, carClass, onlineBooking]);

  const toggleService = useCallback((id: ServiceId) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const addService = useCallback((id: ServiceId) => {
    let added = false;
    setSelected((prev) => {
      if (prev.includes(id)) return prev;
      added = true;
      return [...prev, id];
    });
    return added;
  }, []);

  const isSelected = useCallback((id: ServiceId) => selected.includes(id), [selected]);

  const value: CalculatorApi = useMemo(
    () => ({
      carClassId,
      setCarClassId,
      carClass,
      selected,
      toggleService,
      addService,
      isSelected,
      onlineBooking,
      setOnlineBooking,
      result,
    }),
    [carClassId, carClass, selected, toggleService, addService, isSelected, onlineBooking, result],
  );

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>;
}

/** Доступ к состоянию расчёта. Работает только внутри CalculatorProvider */
export function useCalculatorContext(): CalculatorApi {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error('useCalculatorContext должен использоваться внутри <CalculatorProvider>');
  }
  return context;
}

/**
 * addToEstimateAndScroll — кладёт услугу в смету и переносит пользователя
 * к калькулятору. Плавный скролл уважает prefers-reduced-motion,
 * фокус переводится на блок итога — для клавиатуры и скринридеров.
 */
export function scrollToEstimate() {
  if (typeof window === 'undefined') return;

  const target = document.getElementById('calculator');
  if (!target) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  // Второй кадр на случай, если высота страницы изменилась (например,
  // догрузилась секция) — тогда докручиваем точно к калькулятору.
  window.requestAnimationFrame(() => {
    const rect = target.getBoundingClientRect();
    if (Math.abs(rect.top) > 140) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  });

  const summary = document.getElementById('estimate-summary');
  if (summary) {
    window.setTimeout(
      () => {
        summary.setAttribute('tabindex', '-1');
        summary.focus({ preventScroll: true });
      },
      reduce ? 0 : 650,
    );
  }
}

/**
 * Текст заявки для WhatsApp. Формируется из реальных выбранных услуг
 * и рассчитанной суммы — без «примерных» диапазонов.
 */
export function buildWhatsAppMessage(result: CalculatorResult): string {
  const lines = result.lines.length
    ? result.lines
        .map((line) => `• ${line.title} — от ${formatNumber(line.withClass)} ₽`)
        .join('\n')
    : '• Состав работ уточним на осмотре';

  const discountLine = result.discount
    ? `\nСкидка за онлайн-запись: −${formatNumber(result.discount)} ₽`
    : '';

  return [
    'Здравствуйте! Хочу записаться в AS Detailing.',
    '',
    `Класс авто: ${result.carClass.label}`,
    'Услуги:',
    lines,
    '',
    `Сумма: от ${formatNumber(result.total)} ₽${discountLine}`,
    '',
    'Подскажите, пожалуйста, свободное время на ближайшие дни.',
  ].join('\n');
}
