import type { TFunction } from 'i18next';
import {
  businessCategoryNames,
  businessPromoLabel,
  businessServiceArea,
  isOpenAt,
} from '@src/api/locations';
import type { BusinessCardView, HalalPlaceResult } from './HalalPlacesScreen.types';

function categoryLine(item: HalalPlaceResult, t: TFunction): string {
  const names = businessCategoryNames(item);
  if (names.length > 0) return names.join(' · ');
  return item.category ? t(`map.${item.category}`) : '';
}

function locationLine(item: HalalPlaceResult, t: TFunction): string {
  const serviceArea = businessServiceArea(item, t);
  if (serviceArea) return serviceArea;
  const address = item.address?.split(',').slice(0, 2).join(',').trim();
  return [item.city, address].filter(Boolean).join(' · ');
}

export function toBusinessCardView(item: HalalPlaceResult, now: Date, t: TFunction): BusinessCardView {
  const mobile = item.locationType === 'mobile';
  return {
    id: item.id,
    name: item.name,
    image: item.image || null,
    categoryLine: categoryLine(item, t),
    locationLine: locationLine(item, t),
    locationIcon: mobile ? 'truck-fast-outline' : 'map-marker-outline',
    distance: item.distanceKm === null ? null : t('map.distance', { km: item.distanceKm.toFixed(1) }),
    open: isOpenAt(now, item.openingHours, item.hours),
    discountBadge: item.discountPercent ? t('map.discount_off', { discount: item.discountPercent }) : null,
    promo: businessPromoLabel(item, t),
    foodCategories: item.foodCategories?.length ? item.foodCategories.slice(0, 3).join(' • ') : null,
    averagePrice: item.averageMealCost != null
      ? t('map.average_for_one', { price: item.averageMealCost.toFixed(0) })
      : null,
  };
}
