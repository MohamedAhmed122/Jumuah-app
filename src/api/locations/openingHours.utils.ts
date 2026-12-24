import { WEEKDAYS, type Weekday } from '../weekdays';
import type { OpeningHours } from './locations.types';

export interface OpeningHoursRow {
  close: string | null;
  day: Weekday;
  isToday: boolean;
  open: string | null;
}

interface ZonedMoment {
  minutes: number;
  weekday: Weekday;
}

const LEGACY_HOURS_PATTERN = /^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/;
const TIME_PATTERN = /^(\d{1,2}):(\d{2})$/;

function toMinutes(time: string): number | null {
  const match = time.match(TIME_PATTERN);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function localMoment(now: Date): ZonedMoment {
  return { weekday: WEEKDAYS[(now.getDay() + 6) % 7], minutes: now.getHours() * 60 + now.getMinutes() };
}

export function zonedMoment(now: Date, timeZone?: string): ZonedMoment {
  if (!timeZone) return localMoment(now);
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone, weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(now);
    const value = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
    const weekday = WEEKDAYS.find((day) => day === value('weekday').toLowerCase());
    if (!weekday) return localMoment(now);
    return { weekday, minutes: Number(value('hour')) * 60 + Number(value('minute')) };
  } catch {
    return localMoment(now);
  }
}

export function buildOpeningHoursRows(hours: OpeningHours, today: Weekday): OpeningHoursRow[] {
  return WEEKDAYS.map((day) => ({
    day,
    open: hours[day]?.open ?? null,
    close: hours[day]?.close ?? null,
    isToday: day === today,
  }));
}

function isWithinPeriod(hours: OpeningHours, moment: ZonedMoment): boolean | null {
  const todayIndex = WEEKDAYS.indexOf(moment.weekday);
  const today = hours[moment.weekday];
  const yesterday = hours[WEEKDAYS[(todayIndex + 6) % 7]];
  const yesterdayOpen = yesterday ? toMinutes(yesterday.open) : null;
  const yesterdayClose = yesterday ? toMinutes(yesterday.close) : null;
  if (yesterdayOpen !== null && yesterdayClose !== null && yesterdayClose < yesterdayOpen
    && moment.minutes < yesterdayClose) return true;
  if (!today) return false;
  const open = toMinutes(today.open);
  const close = toMinutes(today.close);
  if (open === null || close === null) return null;
  if (close < open) return moment.minutes >= open;
  return moment.minutes >= open && moment.minutes < close;
}

function isWithinLegacyHours(hours: string | undefined, minutes: number): boolean | null {
  const match = hours?.match(LEGACY_HOURS_PATTERN);
  if (!match) return null;
  const [, openHour, openMinute, closeHour, closeMinute] = match.map(Number);
  return minutes >= openHour * 60 + openMinute && minutes < closeHour * 60 + closeMinute;
}

export function isOpenAt(
  now: Date,
  openingHours: OpeningHours | undefined,
  legacyHours: string | undefined,
  timeZone?: string,
): boolean | null {
  const moment = zonedMoment(now, timeZone);
  if (openingHours && Object.keys(openingHours).length > 0) return isWithinPeriod(openingHours, moment);
  return isWithinLegacyHours(legacyHours, moment.minutes);
}
