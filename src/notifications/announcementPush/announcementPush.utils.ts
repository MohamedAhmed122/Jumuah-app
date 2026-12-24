import { ANNOUNCEMENT_PUSH_REASONS } from './announcementPush.constants';
import type { AnnouncementPushData, AnnouncementPushReason } from './announcementPush.types';

function isPushReason(value: unknown): value is AnnouncementPushReason {
  return ANNOUNCEMENT_PUSH_REASONS.some((reason) => reason === value);
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

export function parseAnnouncementPush(data: Record<string, unknown> | undefined): AnnouncementPushData | null {
  if (!data || data.type !== 'announcement' || typeof data.id !== 'string') return null;
  return {
    type: 'announcement',
    id: data.id,
    mosqueIds: stringArray(data.mosqueIds),
    kind: data.kind === 'class' || data.kind === 'general' ? data.kind : undefined,
    reason: isPushReason(data.reason) ? data.reason : undefined,
  };
}

export function selectPushMosqueId(push: AnnouncementPushData, preferredMosqueId: string | null): string | undefined {
  if (preferredMosqueId && push.mosqueIds.includes(preferredMosqueId)) return preferredMosqueId;
  return push.mosqueIds[0];
}
