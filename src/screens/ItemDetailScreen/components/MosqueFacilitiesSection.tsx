import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import type { TFunction } from 'i18next';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { FacilityView } from '../ItemDetailScreen.types';
import { themedStyles } from './DetailSection.styles';

interface Props { facilities: FacilityView[]; khutbahLine: string | null; t: TFunction }

export function MosqueFacilitiesSection({ facilities, khutbahLine, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  if (facilities.length === 0 && !khutbahLine) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{t('places.facilities')}</Text>
      {facilities.length > 0 && (
        <View style={styles.chips}>
          {facilities.map((facility) => (
            <View key={facility.key} style={styles.chip}>
              <MaterialCommunityIcons name={facility.icon} size={15} color={colors.accent} />
              <Text style={styles.chipText}>{facility.label}</Text>
            </View>
          ))}
        </View>
      )}
      {!!khutbahLine && (
        <View style={styles.line}>
          <MaterialCommunityIcons name="microphone-variant" size={17} color={colors.accentSoft} />
          <Text style={styles.lineText}>{khutbahLine}</Text>
        </View>
      )}
    </View>
  );
}
