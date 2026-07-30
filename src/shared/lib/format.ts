const numberFormatter = new Intl.NumberFormat('ru-RU');
const compactNumberFormatter = new Intl.NumberFormat('ru-RU', {
  notation: 'compact',
  maximumFractionDigits: 1
});
const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit'
});
const dateOnlyFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: 'long',
  year: 'numeric'
});

export function formatMoney(value?: number | null, currency = '₽') {
  if (value == null) return '—';
  return `${numberFormatter.format(value)} ${currency}`;
}

export function formatCompactNumber(value?: number | null) {
  if (value == null) return '—';
  return compactNumberFormatter.format(value);
}

export function formatDate(value?: string | null) {
  if (!value) return 'Дата не указана';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date);
}

export function formatDateOnly(value?: string | null) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : dateOnlyFormatter.format(date);
}

export function joinDefined(
  values: Array<string | number | null | undefined>,
  separator = ' · '
) {
  return values.filter((value) => value !== null && value !== undefined && value !== '').join(separator);
}
