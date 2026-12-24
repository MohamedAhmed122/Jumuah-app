import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { measureTvClockOffset } from '@src/api/tvOffline';

export function useTvClockCheck(onResume: () => void) {
  const [offset, setOffset] = useState<number | null>(null);

  const checkClock = useCallback(async () => {
    const measured = await measureTvClockOffset().catch(() => null);
    if (measured !== null) setOffset(measured);
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return;
      setOffset(null);
      onResume();
    });
    return () => subscription.remove();
  }, [onResume]);

  return { checkClock, offset };
}
