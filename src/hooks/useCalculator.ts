import { useMemo, useState } from 'react';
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

/**
 * useCalculator — вся бизнес-логика расчёта.
 * База берётся по седану, затем умножается на коэффициент класса авто.
 * Скидка 10% применяется к сумме при онлайн-записи.
 */
export function useCalculator(initialCarClass: CarClass['id'] = 'sedan') {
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

  const toggleService = (id: ServiceId) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return {
    carClassId,
    setCarClassId,
    carClass,
    selected,
    toggleService,
    onlineBooking,
    setOnlineBooking,
    result,
  };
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
