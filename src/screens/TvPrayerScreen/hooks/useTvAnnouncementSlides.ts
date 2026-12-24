import { useMemo } from 'react';
import type { TFunction } from 'i18next';
import { isAnnouncementVisible, type Announcement } from '@src/api/announcements';
import type { Mosque } from '@src/api/locations';
import type { AppLanguage } from '@src/i18n/languages';
import { toAnnouncementSlide } from '../TvPrayerScreen.announcements';
import { VISIBILITY_CHECK_MS } from '../TvPrayerScreen.constants';
import { toDateKey } from '../TvPrayerScreen.days';

interface SlideOptions {
  announcements: Announcement[];
  language: AppLanguage;
  mosques: Mosque[];
  now: Date;
  t: TFunction;
}

export function useTvAnnouncementSlides({ announcements, language, mosques, now, t }: SlideOptions) {
  const checkedAt = Math.floor(now.getTime() / VISIBILITY_CHECK_MS) * VISIBILITY_CHECK_MS;

  return useMemo(() => {
    const moment = new Date(checkedAt);
    const mosqueNames = Object.fromEntries(mosques.map((mosque) => [mosque.id, mosque.name]));
    const context = { language, mosqueNames, t, today: toDateKey(moment) };
    return announcements
      .filter((item) => isAnnouncementVisible(item, moment))
      .map((item) => toAnnouncementSlide(item, context));
  }, [announcements, checkedAt, language, mosques, t]);
}
