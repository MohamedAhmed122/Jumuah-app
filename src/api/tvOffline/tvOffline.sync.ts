import { addDays, format } from 'date-fns';
import { APP_LANGUAGES, type AppLanguage } from '@src/i18n/languages';
import { fetchAnnouncementFeed } from '../announcements';
import { fetchMosquePrayerTimes, fetchMosques } from '../locations';
import { TIMETABLE_DAYS_AHEAD, TIMETABLE_TIMEOUT_MS, TV_SNAPSHOT_KEYS } from './tvOffline.constants';
import { writeTvSnapshot } from './tvOffline.storage';
import type { TvSyncOutcome } from './tvOffline.types';

async function syncMosques(language: AppLanguage): Promise<void> {
  const mosques = await fetchMosques(language);
  if (!Array.isArray(mosques) || mosques.length === 0) throw new Error('empty-mosques');
  await writeTvSnapshot(TV_SNAPSHOT_KEYS.mosques(language), mosques);
}

async function syncAnnouncements(mosqueId: string, language: AppLanguage): Promise<void> {
  const announcements = await fetchAnnouncementFeed([mosqueId], language);
  if (!Array.isArray(announcements)) throw new Error('invalid-announcements');
  await writeTvSnapshot(TV_SNAPSHOT_KEYS.announcements(mosqueId, language), announcements);
}

async function syncTimetable(mosqueId: string): Promise<void> {
  const today = new Date();
  const from = format(addDays(today, -1), 'yyyy-MM-dd');
  const to = format(addDays(today, TIMETABLE_DAYS_AHEAD), 'yyyy-MM-dd');
  const items = await fetchMosquePrayerTimes(mosqueId, from, to, TIMETABLE_TIMEOUT_MS);
  if (!Array.isArray(items)) throw new Error('invalid-timetable');
  if (items.length === 0) return;
  const timetable = Object.fromEntries(items.map((item) => [item.date, item.times]));
  await writeTvSnapshot(TV_SNAPSHOT_KEYS.timetable(mosqueId), timetable);
}

export async function syncTvOfflineData(mosqueId: string | null): Promise<TvSyncOutcome> {
  const tasks = [
    ...APP_LANGUAGES.map(syncMosques),
    ...(mosqueId
      ? [syncTimetable(mosqueId), ...APP_LANGUAGES.map((language) => syncAnnouncements(mosqueId, language))]
      : []),
  ];
  const results = await Promise.allSettled(tasks);
  const succeeded = results.filter((result) => result.status === 'fulfilled').length;
  if (succeeded === 0) return 'failed';
  if (succeeded < results.length) return 'partial';
  if (mosqueId) await writeTvSnapshot(TV_SNAPSHOT_KEYS.synced(mosqueId), new Date().toISOString());
  return 'success';
}
