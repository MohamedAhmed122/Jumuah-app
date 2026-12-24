import type { AppLanguage } from '@src/i18n/languages';
import { apiClient } from '../client';
import { LOCATION_ENDPOINTS } from './locations.constants';
import type { BusinessCategory } from './business.types';

export async function fetchBusinessCategories(language: AppLanguage): Promise<BusinessCategory[]> {
  const response = await apiClient.get<BusinessCategory[]>(LOCATION_ENDPOINTS.businessCategories, {
    params: { lang: language },
  });
  return Array.isArray(response.data) ? response.data : [];
}
