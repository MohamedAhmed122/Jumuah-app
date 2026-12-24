import type { BusinessSection } from '@src/api/locations';
import type { Filters } from './HalalPlacesScreen.types';

export const PRICE_MIN = 0;
export const PRICE_MAX = 50;

export const DEFAULT_FILTERS: Filters = {
  foodCategories: [],
  discountOnly: false,
  minPrice: PRICE_MIN,
  maxPrice: PRICE_MAX,
};

export const SECTION_LABEL_KEYS: Record<BusinessSection, string> = {
  food: 'places.food',
  other: 'places.others',
};

export const BUSINESS_SECTIONS: BusinessSection[] = ['food', 'other'];
