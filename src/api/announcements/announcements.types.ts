import type { AppLanguage } from '@src/i18n/languages';
import type { Weekday } from '../weekdays';

export type { Weekday };

export type AnnouncementKind = 'general' | 'class';

export interface ClassSchedule {
  days: Weekday[];
  endDate?: string;
  endTime?: string;
  startDate: string;
  startTime: string;
}

export interface ClassSession {
  date: string;
  endTime?: string;
  startTime: string;
}

export interface Announcement {
  cancelledDates?: string[];
  category?: string;
  classSchedule?: ClassSchedule;
  classStatus?: 'active' | 'paused';
  createdAt?: string;
  date: string;
  descriptionHtml: string;
  detailTags?: string[];
  displayOrder?: number;
  endDate?: string;
  eventDate?: string;
  excerpt?: string;
  hideAfterEndDate?: boolean;
  id: string;
  image: string;
  isPinned: boolean;
  kind?: AnnouncementKind;
  lang: AppLanguage;
  locationMosqueId?: string;
  locationType: 'mosque' | 'outside';
  mosqueIds: string[];
  nextSession?: ClassSession | null;
  outsideLocation?: { address: string; lat: number; lng: number };
  pausedUntil?: string;
  reminderTime?: string;
  title: string;
  updatedAt?: string;
  visibleFrom?: string;
  visibleUntil?: string;
}

export interface CachedAnnouncementFeed {
  announcements: Announcement[];
  scope: string;
}

export interface AnnouncementFeedResult {
  announcements: Announcement[];
  fromCache: boolean;
}
