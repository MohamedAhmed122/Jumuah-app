import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { hasCoordinates, isOpenAt } from '@src/api/locations';
import { buildGallery, buildMosqueInfoRows, buildPlaceInfoRows, placeSubtitle } from '../ItemDetailScreen.info';
import { htmlToPlainText } from '../ItemDetailScreen.utils';
import { useItemActions } from './useItemActions';
import { useItemDetailData } from './useItemDetailData';
import { useMosqueDetailView } from './useMosqueDetailView';
import { usePlaceDetailView } from './usePlaceDetailView';

export function useItemDetailScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const data = useItemDetailData();
  const actions = useItemActions(data.item);
  const mosqueDetail = useMosqueDetailView(data.mosque, t);
  const placeDetail = usePlaceDetailView(data.halalPlace, t);
  const { mosque, halalPlace: place, item } = data;
  const summary = useMemo(() => ({
    infoRows: mosque ? buildMosqueInfoRows(mosque) : place ? buildPlaceInfoRows(place, t) : [],
    gallery: place ? buildGallery(place.image, place.gallery) : buildGallery(item?.image, undefined),
    subtitle: place ? placeSubtitle(place, t) : item?.address ?? '',
    canNavigate: !!item && hasCoordinates(item),
  }), [mosque, place, item, t]);
  return {
    t,
    insets,
    width,
    data,
    actions,
    mosqueDetail,
    placeDetail,
    summary,
    description: place ? htmlToPlainText(place.descriptionHtml) : null,
    openStatus: place ? isOpenAt(new Date(), place.openingHours, place.hours) : null,
  };
}
