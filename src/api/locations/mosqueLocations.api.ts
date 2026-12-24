import type { AppLanguage } from '@src/i18n/languages';
import { apiClient } from '../client';
import { LOCATION_ENDPOINTS } from './locations.constants';
import type { Mosque, MosquePrayerTime } from './locations.types';

export async function fetchMosques(language: AppLanguage): Promise<Mosque[]> {
  const response = await apiClient.get<Mosque[]>(LOCATION_ENDPOINTS.mosques, { params: { lang: language } });
  return response.data;
}

export async function fetchMosquePrayerTimes(
  mosqueId: string,
  from: string,
  to: string,
  timeout?: number,
): Promise<MosquePrayerTime[]> {
  const response = await apiClient.get<MosquePrayerTime[]>(
    LOCATION_ENDPOINTS.mosquePrayerTimes(mosqueId),
    { params: { from, to }, ...(timeout ? { timeout } : {}) },
  );
  return response.data;
}
