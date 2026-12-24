import { useMemo } from 'react';
import type { TFunction } from 'i18next';
import { businessCategoryNames, type HalalPlace } from '@src/api/locations';
import type { PlaceDetailView } from '../ItemDetailScreen.types';

export function usePlaceDetailView(place: HalalPlace | null, t: TFunction): PlaceDetailView | null {
  return useMemo(() => {
    if (!place) return null;
    const names = businessCategoryNames(place);
    return {
      categories: names.length > 0 ? names : place.category ? [t(`map.${place.category}`)] : [],
      contacts: {
        phone: place.phone,
        whatsapp: place.whatsapp,
        website: place.website,
        instagram: place.instagram,
        facebook: place.facebook,
      },
    };
  }, [place, t]);
}
