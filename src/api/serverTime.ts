import { apiClient } from './client';

export async function fetchServerTime(): Promise<number | null> {
  const response = await apiClient.get('/health');
  const time = new Date(String(response.headers.date)).getTime();
  return Number.isNaN(time) ? null : time;
}
