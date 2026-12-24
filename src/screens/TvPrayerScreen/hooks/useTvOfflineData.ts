import { useEffect, useState } from 'react';
import { readTvOfflineData, type TvOfflineData } from '@src/api/tvOffline';
import { useSettingsStore } from '@src/stores/settingsStore';
import { useTvSync } from './useTvSync';

const EMPTY_DATA: TvOfflineData = {
  announcements: [], lastServerTime: null, lastSyncedAt: null, mosqueId: null, mosques: [], timetable: {},
  timetableEnd: null,
};

export function useTvOfflineData() {
  const mosqueId = useSettingsStore((state) => state.preferredMosqueId);
  const language = useSettingsStore((state) => state.appLanguage);
  const setPreferredMosque = useSettingsStore((state) => state.setPreferredMosque);
  const [data, setData] = useState<TvOfflineData>(EMPTY_DATA);
  const { clockOffset, outcome, phase, requestSync, revision } = useTvSync(mosqueId);
  const { mosques } = data;

  useEffect(() => {
    let active = true;
    readTvOfflineData(mosqueId, language)
      .then((next) => { if (active) setData(next); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [mosqueId, language, revision]);

  useEffect(() => {
    if (mosqueId || mosques.length === 0) return;
    void setPreferredMosque(mosques[0].id);
  }, [mosqueId, mosques, setPreferredMosque]);

  const current = data.mosqueId === mosqueId ? data : { ...EMPTY_DATA, mosques };
  return {
    ...current,
    clock: { lastServerTime: data.lastServerTime, offset: clockOffset },
    mosque: mosques.find((item) => item.id === mosqueId) ?? null,
    offline: outcome === 'failed' || outcome === 'partial',
    sync: { lastSyncedAt: current.lastSyncedAt, outcome, phase, requestSync, timetableEnd: current.timetableEnd },
  };
}

export type TvSyncState = ReturnType<typeof useTvOfflineData>['sync'];
