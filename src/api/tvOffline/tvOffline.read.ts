import { APP_LANGUAGES, type AppLanguage } from '@src/i18n/languages';
import type { Announcement } from '../announcements';
import type { Mosque } from '../locations';
import { TV_SNAPSHOT_KEYS } from './tvOffline.constants';
import { readFirstTvSnapshot } from './tvOffline.storage';
import type { TvOfflineData, TvTimetable } from './tvOffline.types';

export async function readTvOfflineData(mosqueId: string | null, language: AppLanguage): Promise<TvOfflineData> {
  const languages = [language, ...APP_LANGUAGES.filter((item) => item !== language)];
  const [mosques, timetable, announcements, lastSyncedAt, lastServerTime] = await Promise.all([
    readFirstTvSnapshot<Mosque[]>(languages.map(TV_SNAPSHOT_KEYS.mosques)),
    mosqueId ? readFirstTvSnapshot<TvTimetable>([TV_SNAPSHOT_KEYS.timetable(mosqueId)]) : null,
    mosqueId
      ? readFirstTvSnapshot<Announcement[]>(languages.map((item) => TV_SNAPSHOT_KEYS.announcements(mosqueId, item)))
      : null,
    mosqueId ? readFirstTvSnapshot<string>([TV_SNAPSHOT_KEYS.synced(mosqueId)]) : null,
    readFirstTvSnapshot<number>([TV_SNAPSHOT_KEYS.clock]),
  ]);

  return {
    announcements: announcements ?? [],
    lastServerTime,
    lastSyncedAt,
    mosqueId,
    mosques: mosques ?? [],
    timetable: timetable ?? {},
    timetableEnd: Object.keys(timetable ?? {}).sort().pop() ?? null,
  };
}
