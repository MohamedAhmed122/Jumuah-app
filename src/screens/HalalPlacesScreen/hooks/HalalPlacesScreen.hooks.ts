import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toBusinessCardView } from '../HalalPlacesScreen.card';
import { isPriceFiltered } from '../HalalPlacesScreen.utils';
import { useBusinessSection } from './useBusinessSection';
import { useHalalCity } from './useHalalCity';
import { useHalalFilters } from './useHalalFilters';
import { useHalalPlacesData } from './useHalalPlacesData';

export function useHalalPlacesScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const data = useHalalPlacesData();
  const city = useHalalCity(data.places);
  const business = useBusinessSection(data.places, data.businessCategories, t);
  const filtering = useHalalFilters(data.places, {
    section: business.section,
    categoryId: business.categoryId,
    city: city.selectedCity,
    coords: city.userCoordinates,
  });
  const { filters, filteredPlaces } = filtering;
  const cards = useMemo(() => {
    const now = new Date();
    return filteredPlaces.map((place) => toBusinessCardView(place, now, t));
  }, [filteredPlaces, t]);
  const filterActive = filters.discountOnly
    || (business.section === 'food' && (filters.foodCategories.length > 0 || isPriceFiltered(filters)));

  return { t, insets, data, city, business, filtering, filterActive, cards };
}
