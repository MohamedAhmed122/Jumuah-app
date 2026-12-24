import { differenceInCalendarDays } from 'date-fns';
import type { TFunction } from 'i18next';
import { parseDateKey } from '@src/api/announcements';
import type { TvSyncOutcome } from '@src/api/tvOffline';
import { DATE_LOCALES, type AppLanguage } from '@src/i18n/languages';
import type { TvSyncPhase } from './hooks/useTvSync';
import { TIMETABLE_WARNING_DAYS } from './TvPrayerScreen.constants';
import { formatTime } from './TvPrayerScreen.format';

interface SyncInput {
  lastSyncedAt: string | null;
  outcome: TvSyncOutcome | null;
  phase: TvSyncPhase;
  timetableEnd: string | null;
}

export interface TvSyncView {
  label: string;
  problem: string | null;
  syncedLine: string;
  timetableLine: string;
  timetableWarning: boolean;
}

function fullDate(date: Date, language: AppLanguage): string {
  return date.toLocaleDateString(DATE_LOCALES[language], { day: 'numeric', month: 'long', year: 'numeric' });
}

function buttonLabel(input: SyncInput, t: TFunction): string {
  if (input.phase === 'syncing') return t('tv.syncing');
  return t(input.phase === 'finished' && input.outcome === 'success' ? 'tv.sync_done' : 'tv.sync_now');
}

function problemText(input: SyncInput, t: TFunction): string | null {
  if (input.phase === 'syncing') return null;
  if (input.outcome === 'failed') return t('tv.sync_failed');
  return input.outcome === 'partial' ? t('tv.sync_partial') : null;
}

export function toSyncView(input: SyncInput, todayKey: string, language: AppLanguage, t: TFunction): TvSyncView {
  const synced = input.lastSyncedAt ? new Date(input.lastSyncedAt) : null;
  const daysLeft = input.timetableEnd
    ? differenceInCalendarDays(parseDateKey(input.timetableEnd), parseDateKey(todayKey))
    : -1;
  return {
    label: buttonLabel(input, t),
    problem: problemText(input, t),
    syncedLine: synced
      ? t('tv.sync_last', { date: `${fullDate(synced, language)}, ${formatTime(synced)}` })
      : t('tv.sync_never'),
    timetableLine: input.timetableEnd && daysLeft >= 0
      ? t('tv.timetable_until', { date: fullDate(parseDateKey(input.timetableEnd), language) })
      : t('tv.timetable_missing'),
    timetableWarning: daysLeft < TIMETABLE_WARNING_DAYS,
  };
}
