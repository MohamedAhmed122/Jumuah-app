import type { AnnouncementKind } from '@src/api/announcements';

import type { ANNOUNCEMENT_PUSH_REASONS } from './announcementPush.constants';

export type AnnouncementPushReason = (typeof ANNOUNCEMENT_PUSH_REASONS)[number];

export interface AnnouncementPushData {
  id: string;
  kind?: AnnouncementKind;
  mosqueIds: string[];
  reason?: AnnouncementPushReason;
  type: 'announcement';
}
