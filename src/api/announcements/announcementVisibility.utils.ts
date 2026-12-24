import { format } from 'date-fns';
import type { Announcement } from './announcements.types';

function toTime(value: string | undefined): number | null {
  if (!value) return null;
  const time = new Date(value).getTime();
  return Number.isNaN(time) ? null : time;
}

export function isAnnouncementVisible(announcement: Announcement, now: Date): boolean {
  const current = now.getTime();
  const visibleFrom = toTime(announcement.visibleFrom);
  const visibleUntil = toTime(announcement.visibleUntil);
  const eventDate = toTime(announcement.eventDate);
  const endDate = toTime(announcement.endDate);
  const lastClassDay = announcement.kind === 'class' ? announcement.classSchedule?.endDate : undefined;

  if (visibleFrom !== null && visibleFrom > current) return false;
  if (lastClassDay && lastClassDay < format(now, 'yyyy-MM-dd')) return false;
  if (announcement.hideAfterEndDate && endDate !== null && endDate <= current) return false;
  if (visibleUntil !== null) return visibleUntil >= current;
  if (eventDate !== null) return (endDate ?? eventDate) > current;
  return true;
}

export function hasOutdatedClassStatus(announcement: Announcement, today: string): boolean {
  if (announcement.classStatus === 'paused' && announcement.pausedUntil) return announcement.pausedUntil <= today;
  return !!announcement.nextSession && announcement.nextSession.date < today;
}
