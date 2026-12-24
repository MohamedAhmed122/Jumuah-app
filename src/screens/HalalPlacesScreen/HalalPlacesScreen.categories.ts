import {
  businessCities,
  type BusinessCategory,
  type BusinessSection,
  type HalalPlace,
} from '@src/api/locations';

export function sectionCategories(
  categories: BusinessCategory[],
  places: HalalPlace[],
  section: BusinessSection,
): Pick<BusinessCategory, 'id' | 'name'>[] {
  const fromEndpoint = categories.filter((category) => category.section === section && category.businessCount > 0);
  if (fromEndpoint.length > 0) return fromEndpoint;
  const seen = new Map<string, string>();
  places.forEach((place) => (place.categories ?? [])
    .filter((category) => category.section === section && !seen.has(category.id))
    .forEach((category) => seen.set(category.id, category.name)));
  return [...seen].map(([id, name]) => ({ id, name }));
}

export function placeCityOptions(places: HalalPlace[]): string[] {
  return [...new Set(places.flatMap(businessCities))].sort((a, b) => a.localeCompare(b));
}
