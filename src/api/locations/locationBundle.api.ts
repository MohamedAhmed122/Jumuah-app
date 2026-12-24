import type { AppLanguage } from "@src/i18n/languages";
import { useSettingsStore } from "@src/stores/settingsStore";
import { readLocationsCache, writeLocationsCache } from "../cache";
import { apiClient } from "../client";
import { fetchBusinessCategories } from "./businessCategories.api";
import {
  BUSINESS_SECTION_ALL,
  LOCATION_CACHE_VERSION,
  LOCATION_ENDPOINTS,
} from "./locations.constants";
import type { Business, BusinessCategory } from "./business.types";
import type {
  CachedLocationBundle,
  LocationBundle,
  Mosque,
} from "./locations.types";
import { isLocationBundle } from './locations.utils';

export async function fetchLocationBundle(
  forceRefresh = false,
  language: AppLanguage = useSettingsStore.getState().appLanguage,
): Promise<LocationBundle> {
  if (!forceRefresh) {
    const cached = await readLocationsCache<CachedLocationBundle>();
    if (
      cached?.version === LOCATION_CACHE_VERSION &&
      cached.language === language &&
      isLocationBundle(cached.bundle)
    )
      return cached.bundle;
  }

  const [mosqueResponse, halalResponse, categories] = await Promise.all([
    apiClient.get<Mosque[]>(LOCATION_ENDPOINTS.mosques),
    apiClient.get<Business[]>(LOCATION_ENDPOINTS.halal, {
      params: { lang: language, section: BUSINESS_SECTION_ALL },
    }),
    fetchBusinessCategories(language).catch((): BusinessCategory[] => []),
  ]);
  const bundle: LocationBundle = {
    businessCategories: categories,
    halal: Array.isArray(halalResponse.data) ? halalResponse.data : [],
    mosques: Array.isArray(mosqueResponse.data) ? mosqueResponse.data : [],
  };

  await writeLocationsCache<CachedLocationBundle>({
    bundle,
    language,
    version: LOCATION_CACHE_VERSION,
  });
  return bundle;
}
