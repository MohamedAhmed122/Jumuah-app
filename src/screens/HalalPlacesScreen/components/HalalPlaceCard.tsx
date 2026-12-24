import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import type { TFunction } from 'i18next';
import { resolveMediaUrl } from '@src/api/media';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { BusinessCardView } from '../HalalPlacesScreen.types';
import { createOpenStyle, themedStyles } from './HalalPlaceCard.styles';

interface Props { view: BusinessCardView; onPress: () => void; t: TFunction }

export function HalalPlaceCard({ view, onPress, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  return (
    <TouchableOpacity
      style={[styles.card, view.discountBadge ? styles.cardOffer : null]}
      activeOpacity={0.84}
      onPress={onPress}
    >
      {!!view.discountBadge && <View style={styles.offerRail} />}
      {view.image ? (
        <Image source={{ uri: resolveMediaUrl(view.image) }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.imageFallback}>
          <MaterialCommunityIcons name="storefront-outline" size={30} color={colors.accent} />
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>{view.name}</Text>
          {!!view.discountBadge && (
            <View style={styles.discountBadge}><Text style={styles.discountText}>{view.discountBadge}</Text></View>
          )}
        </View>
        {!!view.categoryLine && <Text style={styles.type} numberOfLines={1}>{view.categoryLine}</Text>}
        {!!view.locationLine && (
          <View style={styles.addressRow}>
            <MaterialCommunityIcons name={view.locationIcon} size={14} color={colors.accent} />
            <Text style={styles.address} numberOfLines={1}>{view.locationLine}</Text>
          </View>
        )}
        <View style={styles.meta}>
          {!!view.distance && <Text style={styles.distance}>{view.distance}</Text>}
          {view.open !== null && (
            <Text style={[styles.open, createOpenStyle(colors, view.open)]}>{view.open ? t('map.open_now') : t('map.closed')}</Text>
          )}
        </View>
        {(!!view.foodCategories || !!view.averagePrice) && (
          <View style={styles.foodMeta}>
            {!!view.foodCategories && <Text style={styles.foodCategories} numberOfLines={1}>{view.foodCategories}</Text>}
            {!!view.averagePrice && <Text style={styles.price}>{view.averagePrice}</Text>}
          </View>
        )}
        {!!view.promo && <Text style={styles.promo} numberOfLines={1}>{view.promo}</Text>}
      </View>
      <MaterialCommunityIcons name="chevron-right" size={20} color={colors.border} />
    </TouchableOpacity>
  );
}
