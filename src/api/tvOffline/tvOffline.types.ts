import type { Announcement } from '../announcements';
import type { Mosque, MosquePrayerTime } from '../locations';

export type TvTimetable = Record<string, MosquePrayerTime['times']>;

export type TvSyncOutcome = 'success' | 'partial' | 'failed';

export interface TvOfflineData {
  announcements: Announcement[];
  lastServerTime: number | null;
  lastSyncedAt: string | null;
  mosqueId: string | null;
  mosques: Mosque[];
  timetable: TvTimetable;
  timetableEnd: string | null;
}
