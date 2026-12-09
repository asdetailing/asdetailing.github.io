/**
 * Форматирование цен и чисел для всего сайта.
 * Все суммы — в рублях, без копеек.
 */

const nf = new Intl.NumberFormat('ru-RU', {
  maximumFractionDigits: 0,
});

/** 120000 → "120 000" */
export function formatNumber(value: number): string {
  return nf.format(Math.round(value));
}

/** 120000 → "120 000 ₽" */
export function formatPrice(value: number): string {
  return `${formatNumber(value)} ₽`;
}

/**
 * Дробные значения не показываем: цены округляем до 500 ₽ вниз,
 * чтобы «от … ₽» не выглядело как точный расчёт.
 */
export function roundTo500(value: number): number {
  return Math.max(0, Math.floor(value / 500) * 500);
}

/** Телефон в формате для tel: ссылки */
export function telHref(raw: string): string {
  return `tel:${raw.replace(/[^\d+]/g, '')}`;
}
