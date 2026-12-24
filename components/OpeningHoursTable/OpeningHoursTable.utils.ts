import { DATE_LOCALES, type AppLanguage } from '@src/i18n/languages';
import type { OpeningHoursRow } from '@src/api/locations';
import type { OpeningHoursRowView } from './OpeningHoursTable.types';

const REFERENCE_MONDAY = new Date(2024, 0, 1, 12);

export function weekdayName(index: number, language: AppLanguage): string {
  const date = new Date(REFERENCE_MONDAY);
  date.setDate(REFERENCE_MONDAY.getDate() + index);
  const label = date.toLocaleDateString(DATE_LOCALES[language], { weekday: 'long' });
  return label.charAt(0).toLocaleUpperCase() + label.slice(1);
}

export function toRowView(row: OpeningHoursRow, index: number, language: AppLanguage, closedLabel: string): OpeningHoursRowView {
  const closed = !row.open || !row.close;
  return {
    key: row.day,
    label: weekdayName(index, language),
    value: closed ? closedLabel : `${row.open} – ${row.close}`,
    closed,
    isToday: row.isToday,
  };
}
