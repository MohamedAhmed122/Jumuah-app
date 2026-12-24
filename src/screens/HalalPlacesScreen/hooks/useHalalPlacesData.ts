import { useCallback, useEffect, useState } from 'react';
import {
  fetchHalalCategories,
  fetchLocationBundle,
  type BusinessCategory,
  type HalalPlace,
} from '@src/api/locations';
import { useSettingsStore } from '@src/stores/settingsStore';

export function useHalalPlacesData() {
  const language = useSettingsStore((state) => state.appLanguage);
  const [places, setPlaces] = useState<HalalPlace[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [businessCategories, setBusinessCategories] = useState<BusinessCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);

  const loadData = useCallback(async (forceRefresh = false) => {
    try {
      setError(false);
      const [bundle, remoteCategories] = await Promise.all([
        fetchLocationBundle(forceRefresh, language),
        fetchHalalCategories().catch(() => []),
      ]);
      setPlaces(bundle.halal);
      setBusinessCategories(bundle.businessCategories);
      setCategories([...new Set([
        ...remoteCategories,
        ...bundle.halal.flatMap((place) => place.foodCategories ?? []),
      ])].sort((a, b) => a.localeCompare(b)));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [language]);

  useEffect(() => { void loadData(); }, [loadData]);

  const refresh = useCallback(() => {
    setRefreshing(true);
    void loadData(true);
  }, [loadData]);

  return { places, categories, businessCategories, loading, refreshing, error, loadData, refresh };
}
