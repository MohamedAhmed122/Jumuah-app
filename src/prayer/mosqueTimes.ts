import type { PrayerName } from '@constants/prayerMethods';
import { PRAYER_NAMES } from '@constants/prayerMethods';
import type { Mosque, MosquePrayerTime } from '@src/api/locations';
import type { PrayerTimes } from './calculator';

export type IqamaTimes = Partial<Record<PrayerName, Date>>;

function localDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function timeStringToDate(date: Date, time: string): Date | null {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [hours, minutes] = time.split(':').map(Number);
  const result = new Date(date);
  result.setHours(hours, minutes, 0, 0);
  return Number.isNaN(result.getTime()) ? null : result;
}

export function applyMosquePrayerTimes(
  base: PrayerTimes,
  date: Date,
  times: MosquePrayerTime['times'],
): PrayerTimes {
  const resolved = { ...base };
  let appliedCount = 0;

  for (const prayer of PRAYER_NAMES) {
    const time = times[prayer];
    const override = time ? timeStringToDate(date, time) : null;
    if (!override) continue;
    resolved[prayer] = override;
    appliedCount += 1;
  }

  if (appliedCount > 0) {
    const asrWindowMinutes = Math.max(0, Math.round((resolved.maghrib.getTime() - resolved.asr.getTime()) / 60000));
    resolved.meta = {
      ...base.meta,
      highLatitudeFallback: base.meta.highLatitudeFallback && appliedCount < PRAYER_NAMES.length,
      asrWindowMinutes,
      isAsrWindowShort: asrWindowMinutes > 0 && asrWindowMinutes < 45,
    };
  }
  return resolved;
}

export function calculateIqamaTimes(
  prayerTimes: PrayerTimes,
  mosque: Mosque | null,
): IqamaTimes {
  if (!mosque) return {};
  const resolved: IqamaTimes = {};

  for (const prayer of PRAYER_NAMES) {
    const exactTime = mosque.iqamaTimes?.[prayer];
    const exactDate = exactTime ? timeStringToDate(prayerTimes[prayer], exactTime) : null;
    if (exactDate) {
      resolved[prayer] = exactDate;
      continue;
    }

    const offset = mosque.iqamaOffsets?.[prayer];
    if (offset !== undefined) {
      resolved[prayer] = new Date(prayerTimes[prayer].getTime() + offset * 60 * 1000);
    }
  }

  return resolved;
}

export interface JummahSession {
  adhan: Date;
  iqama: Date | null;
}

export function getActiveJummahSessions(mosque: Mosque | null, date: Date): JummahSession[] {
  if (date.getDay() !== 5) return [];

  const schedule = mosque?.jummahSchedule;
  if (!schedule) return [];

  const dateKey = localDateKey(date);
  if (!schedule.allFridays) {
    if (!schedule.startDate || !schedule.endDate) return [];
    if (dateKey < schedule.startDate || dateKey > schedule.endDate) return [];
  }

  const iqamaTimes = schedule.iqamaTimes?.length === schedule.times.length ? schedule.iqamaTimes : [];
  return schedule.times
    .map((time, index): JummahSession | null => {
      const adhan = timeStringToDate(date, time);
      if (!adhan) return null;
      const iqamaTime = iqamaTimes[index];
      const iqama = iqamaTime ? timeStringToDate(date, iqamaTime) : null;
      return { adhan, iqama: iqama && iqama.getTime() > adhan.getTime() ? iqama : null };
    })
    .filter((session): session is JummahSession => session !== null)
    .sort((a, b) => a.adhan.getTime() - b.adhan.getTime());
}

export function getActiveJummahTimes(mosque: Mosque | null, date: Date): Date[] {
  return getActiveJummahSessions(mosque, date).map((session) => session.adhan);
}
