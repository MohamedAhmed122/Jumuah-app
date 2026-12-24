import type { ThemeColors } from '@constants/Colors';
import type { ClassStatusTone } from '@src/api/announcements';

export const STATUS_ICONS: Record<ClassStatusTone, 'calendar-clock' | 'pause-circle-outline' | 'calendar-blank-outline'> = {
  normal: 'calendar-clock',
  paused: 'pause-circle-outline',
  muted: 'calendar-blank-outline',
};

export const ICON_SIZE = { compact: 13, large: 18 } as const;

export const STATUS_COLOR_KEYS: Record<ClassStatusTone, keyof ThemeColors> = {
  normal: 'accent',
  paused: 'warning',
  muted: 'textMuted',
};
