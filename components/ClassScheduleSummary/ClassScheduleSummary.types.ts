import type { Announcement, ClassCancellationLine, ClassStatusLine } from '@src/api/announcements';

export interface ClassScheduleSummaryProps {
  announcement: Announcement;
  compact?: boolean;
}

export interface ClassScheduleView {
  cancellation: ClassCancellationLine | null;
  schedule: string;
  status: ClassStatusLine;
}
