import type { AppLanguage } from '@src/i18n/languages';

export const TIMETABLE_DAYS_AHEAD = 366;
export const TIMETABLE_TIMEOUT_MS = 30000;

export const TV_SNAPSHOT_KEYS = {
  announcements: (mosqueId: string, language: AppLanguage) => `announcements:${mosqueId}:${language}`,
  clock: 'clock',
  mosques: (language: AppLanguage) => `mosques:${language}`,
  synced: (mosqueId: string) => `synced:${mosqueId}`,
  timetable: (mosqueId: string) => `timetable:${mosqueId}`,
} as const;
