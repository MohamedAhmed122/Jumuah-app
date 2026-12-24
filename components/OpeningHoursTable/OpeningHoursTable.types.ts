import type { OpeningHours } from '@src/api/locations';

export interface OpeningHoursTableProps {
  legacyHours?: string;
  openingHours?: OpeningHours;
  timeZone?: string;
}

export interface OpeningHoursRowView {
  closed: boolean;
  isToday: boolean;
  key: string;
  label: string;
  value: string;
}

export interface OpeningHoursView {
  legacy: string | null;
  rows: OpeningHoursRowView[];
}
