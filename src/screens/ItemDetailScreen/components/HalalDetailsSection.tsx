import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import type { TFunction } from 'i18next';
import { CopyValueRow } from '@components/CopyValueRow';
import type { HalalPlace } from '@src/api/locations';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import { themedStyles } from './HalalDetailsSection.styles';

interface Props { place: HalalPlace | null; categories: string[]; description: string | null; t: TFunction }

export function HalalDetailsSection({ place, categories, description, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  if (!place) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{t('map.details')}</Text>
      {!!place.discountPercent && <Offer discount={place.discountPercent} t={t} />}
      <Text style={styles.body}>{description || t('map.no_details')}</Text>
      <View style={styles.categories}>
        {categories.map((category) => (
          <Text style={styles.category} key={`category:${category}`}>{category}</Text>
        ))}
        {(place.foodCategories ?? []).map((category) => (
          <Text style={styles.category} key={category}>{category}</Text>
        ))}
      </View>
      {!!place.promoCode && <CopyValueRow label={t('places.promo_code')} value={place.promoCode} />}
      {place.averageMealCost != null && (
        <View style={styles.price}>
          <MaterialCommunityIcons name="account-cash-outline" size={21} color={colors.accent} />
          <Text style={styles.priceValue}>{t('map.average_for_one', { price: place.averageMealCost.toFixed(0) })}</Text>
        </View>
      )}
    </View>
  );
}

function Offer({ discount, t }: { discount: number; t: TFunction }) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  return (
    <View style={styles.offer}>
      <MaterialCommunityIcons name="sale" size={24} color={colors.onAccent} />
      <View style={styles.offerText}>
        <Text style={styles.offerTitle}>{t('map.discount_off', { discount })}</Text>
      </View>
    </View>
  );
}
