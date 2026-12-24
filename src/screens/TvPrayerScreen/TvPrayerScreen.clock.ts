import { CLOCK_TOLERANCE_MS, EARLIEST_VALID_TIME } from './TvPrayerScreen.constants';

interface ClockInput {
  lastServerTime: number | null;
  now: number;
  offset: number | null;
}

export function isClockWrong({ lastServerTime, now, offset }: ClockInput): boolean {
  if (offset !== null && Math.abs(offset) > CLOCK_TOLERANCE_MS) return true;
  return now < Math.max(EARLIEST_VALID_TIME, lastServerTime ?? 0) - CLOCK_TOLERANCE_MS;
}
