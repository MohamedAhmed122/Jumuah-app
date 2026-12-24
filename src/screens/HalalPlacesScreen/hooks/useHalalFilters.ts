import { useMemo, useState } from 'react';
import type { BusinessSection, HalalPlace } from '@src/api/locations';
import { DEFAULT_FILTERS } from '../HalalPlacesScreen.constants';
import type { Filters } from '../HalalPlacesScreen.types';
import { matchesFilters, queryPlaces, withDistance } from '../HalalPlacesScreen.utils';

interface Scope {
  categoryId: string | null;
  city: string;
  coords: { lat: number; lng: number };
  section: BusinessSection;
}

export function useHalalFilters(places: HalalPlace[], { categoryId, city, coords, section }: Scope) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [draftFilters, setDraftFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [filterVisible, setFilterVisible] = useState(false);
  const basePlaces = useMemo(
    () => queryPlaces(places, { section, categoryId, city, search }),
    [places, section, categoryId, city, search],
  );
  const filteredPlaces = useMemo(
    () => withDistance(basePlaces.filter((place) => matchesFilters(place, filters, section)), coords),
    [basePlaces, filters, section, coords],
  );
  const draftCount = useMemo(
    () => basePlaces.filter((place) => matchesFilters(place, draftFilters, section)).length,
    [basePlaces, draftFilters, section],
  );

  const openFilters = () => {
    setDraftFilters({ ...filters, foodCategories: [...filters.foodCategories] });
    setFilterVisible(true);
  };
  const closeFilters = () => setFilterVisible(false);
  const resetDraft = () => setDraftFilters({ ...DEFAULT_FILTERS, foodCategories: [] });
  const applyFilters = () => {
    setFilters(draftFilters);
    setFilterVisible(false);
  };

  return {
    search, setSearch, filters, draftFilters, setDraftFilters, filteredPlaces, draftCount,
    filterVisible, openFilters, closeFilters, resetDraft, applyFilters,
  };
}
