import {
  businessCategoryNames,
  businessSections,
  hasCoordinates,
  servesCity,
  type BusinessSection,
  type HalalPlace,
} from '@src/api/locations';
import { PRICE_MAX, PRICE_MIN } from './HalalPlacesScreen.constants';
import type { BusinessQuery, Filters, HalalPlaceResult } from './HalalPlacesScreen.types';

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const radius = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return radius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function plainText(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

export function isPriceFiltered(filters: Filters): boolean {
  return filters.minPrice > PRICE_MIN || filters.maxPrice < PRICE_MAX;
}

export function matchesFilters(place: HalalPlace, filters: Filters, section: BusinessSection): boolean {
  if (filters.discountOnly && !(place.discountPercent && place.discountPercent > 0)) return false;
  if (section !== 'food') return true;
  const categories = new Set((place.foodCategories ?? []).map((item) => item.toLocaleLowerCase()));
  if (!filters.foodCategories.every((item) => categories.has(item.toLocaleLowerCase()))) return false;
  if (!isPriceFiltered(filters)) return true;
  return place.averageMealCost != null
    && place.averageMealCost >= filters.minPrice
    && place.averageMealCost <= filters.maxPrice;
}

function inCategory(place: HalalPlace, categoryId: string | null): boolean {
  if (!categoryId) return true;
  return (place.categoryIds ?? []).includes(categoryId)
    || (place.categories ?? []).some((category) => category.id === categoryId);
}

function matchesSearch(place: HalalPlace, query: string): boolean {
  if (!query) return true;
  return [
    place.name, place.address, place.city, plainText(place.descriptionHtml),
    ...(place.foodCategories ?? []), ...businessCategoryNames(place), ...(place.serviceCities ?? []),
  ].some((value) => value?.toLocaleLowerCase().includes(query));
}

export function queryPlaces(places: HalalPlace[], query: BusinessQuery): HalalPlace[] {
  const search = query.search.trim().toLocaleLowerCase();
  return places.filter((place) => businessSections(place).includes(query.section)
    && inCategory(place, query.categoryId)
    && servesCity(place, query.city)
    && matchesSearch(place, search));
}

export function withDistance(places: HalalPlace[], coords: { lat: number; lng: number }): HalalPlaceResult[] {
  return places.map((place) => ({
    ...place,
    distanceKm: hasCoordinates(place) ? haversineKm(coords.lat, coords.lng, place.lat, place.lng) : null,
  }));
}

export function fallbackCity(cities: string[]): string {
  return cities.includes('Vilnius') ? 'Vilnius' : cities[0] ?? 'Vilnius';
}
