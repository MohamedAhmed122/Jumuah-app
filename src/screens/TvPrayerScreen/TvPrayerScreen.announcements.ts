import type { TFunction } from 'i18next';
import {
  announcementSummary,
  formatClassSchedule,
  formatClassStatus,
  hasOutdatedClassStatus,
  isClassAnnouncement,
  type Announcement,
} from '@src/api/announcements';
import type { AppLanguage } from '@src/i18n/languages';
import { formatShortDate, formatTime } from './TvPrayerScreen.format';
import type { TvAnnouncementSlide } from './TvPrayerScreen.types';

interface SlideContext {
  language: AppLanguage;
  mosqueNames: Record<string, string>;
  t: TFunction;
  today: string;
}

function eventDetails(announcement: Announcement, context: SlideContext): string[] {
  if (!announcement.eventDate) return [];
  const start = new Date(announcement.eventDate);
  const end = announcement.endDate ? new Date(announcement.endDate) : null;
  const time = end ? `${formatTime(start)} – ${formatTime(end)}` : formatTime(start);
  return [formatShortDate(start, context.language), time];
}

function classDetails(announcement: Announcement, context: SlideContext): string[] {
  if (!announcement.classSchedule) return [];
  const schedule = formatClassSchedule(announcement.classSchedule, context);
  if (hasOutdatedClassStatus(announcement, context.today)) return [schedule];
  const status = formatClassStatus(announcement, context);
  return [schedule, status.text, ...(status.next ? [status.next] : [])];
}

function locationDetail(announcement: Announcement, context: SlideContext): string[] {
  if (announcement.locationType === 'outside') {
    return announcement.outsideLocation?.address ? [announcement.outsideLocation.address] : [];
  }
  const name = announcement.locationMosqueId ? context.mosqueNames[announcement.locationMosqueId] : undefined;
  return name ? [name] : [];
}

function fallbackTag(announcement: Announcement, context: SlideContext): string {
  if (isClassAnnouncement(announcement)) return context.t('community.class');
  return context.t(announcement.eventDate ? 'community.event' : 'community.announcement');
}

function derivedDetails(announcement: Announcement, context: SlideContext): string[] {
  const timing = isClassAnnouncement(announcement)
    ? classDetails(announcement, context)
    : eventDetails(announcement, context);
  return [...timing, ...locationDetail(announcement, context)];
}

export function toAnnouncementSlide(announcement: Announcement, context: SlideContext): TvAnnouncementSlide {
  const tags = announcement.detailTags?.filter((tag) => tag.trim().length > 0) ?? [];
  return {
    key: announcement.id,
    tag: announcement.category?.trim() || fallbackTag(announcement, context),
    title: announcement.title,
    body: announcementSummary(announcement),
    details: tags.length > 0 ? tags : derivedDetails(announcement, context),
  };
}
