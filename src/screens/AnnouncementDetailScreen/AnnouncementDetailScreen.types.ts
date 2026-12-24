import type { Announcement } from '@src/api/announcements';

export type AnnouncementRouteParams = { id: string; mosqueId?: string; mosqueIds?: string };

export interface AnnouncementLocationProps {
  locationType: 'mosque' | 'outside';
  outsideAddress?: string;
  mosqueName: string;
}

export interface ResolvedAnnouncement {
  announcement: Announcement | null;
  missing: boolean;
}

export type AnnouncementStateType = 'loading' | 'error' | 'missing';
