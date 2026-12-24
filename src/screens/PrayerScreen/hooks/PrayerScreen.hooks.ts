import { useCallback, useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getActiveJummahTimes } from '@src/prayer/mosqueTimes';
import { toHijri } from '@src/prayer/hijri';
import { useSettingsStore } from '@src/stores/settingsStore';
import {
  getActivePrayer, getNextPrayer, getPrayerProgress, getPreviousPrayer, getWidgetSchedule,
} from '../PrayerScreen.utils';
import { useMosquePrayerData } from './useMosquePrayerData';
import { usePrayerCountdown } from './usePrayerCountdown';
import { usePrayerLogs } from './usePrayerLogs';
import { usePrayerWarnings } from './usePrayerWarnings';
import { usePrayerWidgetSync } from './usePrayerWidgetSync';

export function usePrayerScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const settings = useSettingsStore();
  const prayerData = useMosquePrayerData(settings.preferredMosqueId);
  const prayerLogs = usePrayerLogs(prayerData.today);
  const warnings = usePrayerWarnings();
  const [refreshing, setRefreshing] = useState(false);
  const jummahTimes = getActiveJummahTimes(prayerData.mosque, new Date());
  const activePrayer = getActivePrayer(prayerData.times);
  const nextPrayer = getNextPrayer(prayerData.times, jummahTimes);
  const previousPrayer = getPreviousPrayer(prayerData.times, jummahTimes);
  const progress = getPrayerProgress(previousPrayer, nextPrayer);
  const widgetCoordinates = prayerData.mosque
    ? { lat: prayerData.mosque.lat, lng: prayerData.mosque.lng }
    : settings.userCoordinates;
  const widgetSchedule = getWidgetSchedule(prayerData.times, jummahTimes, widgetCoordinates);
  const countdown = usePrayerCountdown(nextPrayer, t);
  const hijriDate = toHijri(new Date(), settings.appLanguage);
  const mosqueName = prayerData.mosque?.name ?? `${t('onboarding.app_name')} ${t('onboarding.app_name_sub')}`;

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      await prayerData.loadPrayerData();
      await prayerLogs.loadLogs();
      if (!cancelled) setRefreshing(false);
    })();
    return () => { cancelled = true; };
  }, [prayerData.refreshNonce, prayerData.loadPrayerData, prayerLogs.loadLogs]);
  usePrayerWidgetSync(
    nextPrayer, previousPrayer, progress, widgetSchedule, { hijriDate, mosqueName, sunrise: prayerData.times.sunrise }, t,
  );

  const refresh = useCallback(() => {
    setRefreshing(true);
    prayerData.refresh();
  }, [prayerData.refresh]);
  const mosqueId = prayerData.mosque?.id;
  const openMosque = useCallback(() => {
    if (mosqueId) router.push({ pathname: '/item/[type]/[id]', params: { type: 'mosque', id: mosqueId } });
  }, [mosqueId]);
  const gregorianDate = new Date().toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric',
  });

  return {
    t, insets, settings, prayerData, prayerLogs, warnings, refreshing, refresh,
    hijriDate, gregorianDate, jummahTimes, activePrayer,
    nextPrayer, countdown, openMosque,
  };
}
