import { format } from 'date-fns';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
  formatClassCancellation,
  formatClassSchedule,
  formatClassStatus,
  type Announcement,
} from '@src/api/announcements';
import { useSettingsStore } from '@src/stores/settingsStore';
import type { ClassScheduleView } from '../ClassScheduleSummary.types';

export function useClassScheduleView(announcement: Announcement): ClassScheduleView | null {
  const { t } = useTranslation();
  const language = useSettingsStore((state) => state.appLanguage);
  const today = format(new Date(), 'yyyy-MM-dd');

  return useMemo(() => {
    if (announcement.kind !== 'class' || !announcement.classSchedule) return null;
    const context = { t, language, today };
    return {
      schedule: formatClassSchedule(announcement.classSchedule, context),
      status: formatClassStatus(announcement, context),
      cancellation: formatClassCancellation(announcement, context),
    };
  }, [announcement, language, t, today]);
}
