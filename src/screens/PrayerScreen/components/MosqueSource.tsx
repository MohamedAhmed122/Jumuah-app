import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import type { TFunction } from 'i18next';
import type { Mosque } from '@src/api/locations';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { PrayerSource } from '../PrayerScreen.types';
import { themedStyles } from './MosqueSource.styles';

interface Props { mosque: Mosque | null; source: PrayerSource; onPress: () => void; t: TFunction }

export function MosqueSource({ mosque, source, onPress, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  if (!mosque) return null;
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityHint={t('places.mosque_details')}
      activeOpacity={0.82}
    >
      <MaterialCommunityIcons name="mosque" size={17} color={colors.accent} />
      <View style={styles.text}>
        <Text style={styles.name}>{mosque.name}</Text>
        <Text style={styles.detail}>{t(source === 'mosque' ? 'prayer.source_mosque' : 'prayer.source_calculated')}</Text>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={18} color={colors.iconMuted} />
    </TouchableOpacity>
  );
}
