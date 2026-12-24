import type { TFunction } from 'i18next';
import { businessServiceArea, hasCoordinates, type HalalPlace, type Mosque } from '@src/api/locations';
import type { InfoRowView } from './ItemDetailScreen.types';

function coordinateRow(item: { lat?: number; lng?: number }): InfoRowView[] {
  if (!hasCoordinates(item)) return [];
  return [{ key: 'coordinates', icon: 'map-marker-outline', label: `${item.lat.toFixed(5)}, ${item.lng.toFixed(5)}` }];
}

export function buildMosqueInfoRows(mosque: Mosque): InfoRowView[] {
  return [
    ...(mosque.phone ? [{ key: 'phone', icon: 'phone-outline' as const, label: mosque.phone }] : []),
    ...(mosque.hours ? [{ key: 'hours', icon: 'clock-outline' as const, label: mosque.hours }] : []),
    ...coordinateRow(mosque),
  ];
}

export function buildPlaceInfoRows(place: HalalPlace, t: TFunction): InfoRowView[] {
  const serviceArea = businessServiceArea(place, t);
  return [
    ...(serviceArea ? [{ key: 'service', icon: 'truck-fast-outline' as const, label: serviceArea }] : []),
    ...coordinateRow(place),
    ...(place.city
      ? [{ key: 'city', icon: 'city-variant-outline' as const, label: `${place.city}, ${place.country || 'Lithuania'}` }]
      : []),
  ];
}

export function buildGallery(image: string | undefined, gallery: string[] | undefined): string[] {
  return [image, ...(gallery ?? [])].filter((uri): uri is string => !!uri);
}

export function placeSubtitle(place: HalalPlace, t: TFunction): string {
  return place.address || businessServiceArea(place, t) || place.city;
}
