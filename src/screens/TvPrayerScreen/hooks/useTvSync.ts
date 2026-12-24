import { useCallback, useEffect, useState } from 'react';
import { syncTvOfflineData, type TvSyncOutcome } from '@src/api/tvOffline';
import { SYNC_CONFIRMATION_MS } from '../TvPrayerScreen.constants';
import { useRefreshLoop } from './useRefreshLoop';
import { useTvClockCheck } from './useTvClockCheck';

export type TvSyncPhase = 'idle' | 'syncing' | 'finished';

export function useTvSync(mosqueId: string | null) {
  const [requests, setRequests] = useState(0);
  const [revision, setRevision] = useState(0);
  const [phase, setPhase] = useState<TvSyncPhase>('idle');
  const [outcome, setOutcome] = useState<TvSyncOutcome | null>(null);

  const restart = useCallback(() => setRequests((current) => current + 1), []);
  const { checkClock, offset } = useTvClockCheck(restart);

  const load = useCallback(async (isActive: () => boolean) => {
    const [result] = await Promise.all([
      syncTvOfflineData(mosqueId).catch((): TvSyncOutcome => 'failed'),
      checkClock(),
    ]);
    if (isActive()) {
      setOutcome(result);
      setPhase((current) => (current === 'syncing' ? 'finished' : current));
      if (result !== 'failed') setRevision((current) => current + 1);
    }
    return result === 'success';
  }, [mosqueId, checkClock]);

  useRefreshLoop(load, requests);

  useEffect(() => {
    if (phase !== 'finished') return;
    const timer = setTimeout(() => setPhase('idle'), SYNC_CONFIRMATION_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const requestSync = useCallback(() => {
    if (phase === 'syncing') return;
    setPhase('syncing');
    restart();
  }, [phase, restart]);

  return { clockOffset: offset, outcome, phase, requestSync, revision };
}
