import type { TFunction } from 'i18next';
import type { Business, BusinessSection } from './business.types';

export function hasCoordinates<T extends { lat?: number; lng?: number }>(item: T): item is T & { lat: number; lng: number } {
  return typeof item.lat === 'number' && typeof item.lng === 'number'
    && Number.isFinite(item.lat) && Number.isFinite(item.lng);
}

export function isMobileBusiness(business: Business): boolean {
  return business.locationType === 'mobile';
}

export function businessSections(business: Business): BusinessSection[] {
  if (business.sections && business.sections.length > 0) return business.sections;
  return business.category ? ['food'] : [];
}

export function businessCategoryNames(business: Business, section?: BusinessSection): string[] {
  return (business.categories ?? [])
    .filter((category) => !section || category.section === section)
    .map((category) => category.name);
}

export function businessCities(business: Business): string[] {
  return [business.city, ...(business.serviceCities ?? [])].filter(Boolean);
}

export function servesCity(business: Business, city: string): boolean {
  if (!city || business.serviceAllLithuania) return true;
  return businessCities(business).includes(city);
}

export function businessServiceArea(business: Business, t: TFunction): string | null {
  if (!isMobileBusiness(business)) return null;
  const area = business.serviceAllLithuania
    ? t('places.all_lithuania')
    : (business.serviceCities && business.serviceCities.length > 0 ? business.serviceCities : [business.city])
      .filter(Boolean).join(', ');
  return area ? t('places.comes_to_you', { area }) : t('places.comes_to_you_short');
}

export function businessPromoLabel(business: Business, t: TFunction): string | null {
  const parts: string[] = [];
  if (business.discountPercent) parts.push(t('map.discount_off', { discount: business.discountPercent }));
  if (business.promoCode) parts.push(t('places.code', { code: business.promoCode }));
  return parts.length > 0 ? parts.join(' · ') : null;
}
