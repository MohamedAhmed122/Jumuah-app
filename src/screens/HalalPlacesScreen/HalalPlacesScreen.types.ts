import type { Dispatch, SetStateAction } from 'react';
import type { BusinessSection, HalalPlace } from '@src/api/locations';

export interface Filters {
  foodCategories: string[];
  discountOnly: boolean;
  minPrice: number;
  maxPrice: number;
}

export interface HalalPlaceResult extends HalalPlace {
  distanceKm: number | null;
}

export type SetFilters = Dispatch<SetStateAction<Filters>>;

export interface CategoryChip {
  id: string | null;
  label: string;
}

export interface BusinessQuery {
  categoryId: string | null;
  city: string;
  search: string;
  section: BusinessSection;
}

export interface SectionTab {
  label: string;
  value: BusinessSection;
}

export interface BusinessCardView {
  averagePrice: string | null;
  categoryLine: string;
  discountBadge: string | null;
  distance: string | null;
  foodCategories: string | null;
  id: string;
  image: string | null;
  locationIcon: 'truck-fast-outline' | 'map-marker-outline';
  locationLine: string;
  name: string;
  open: boolean | null;
  promo: string | null;
}
