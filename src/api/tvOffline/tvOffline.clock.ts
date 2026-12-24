import { fetchServerTime } from '../serverTime';
import { TV_SNAPSHOT_KEYS } from './tvOffline.constants';
import { writeTvSnapshot } from './tvOffline.storage';

export async function measureTvClockOffset(): Promise<number | null> {
  const serverTime = await fetchServerTime();
  if (serverTime === null) return null;
  const offset = Date.now() - serverTime;
  await writeTvSnapshot(TV_SNAPSHOT_KEYS.clock, serverTime);
  return offset;
}
