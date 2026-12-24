import { Text, View } from 'react-native';
import type { TFunction } from 'i18next';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { DetailItem, ItemType } from '../ItemDetailScreen.types';
import { createStatusStyles, themedStyles } from './DetailHeading.styles';

interface Props { item: DetailItem; subtitle: string; type?: ItemType; openStatus: boolean | null; t: TFunction }

export function DetailHeading({ item, subtitle, type, openStatus, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const statusStyles = createStatusStyles(useThemeColors(), openStatus === true);
  return (
    <View style={styles.container}>
      <View style={styles.titleWrap}>
        <Text style={styles.title}>{item.name}</Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {type === 'halal' && openStatus !== null && (
        <View style={[styles.statusPill, statusStyles.pill]}>
          <Text style={[styles.statusText, statusStyles.text]}>
            {openStatus ? t('map.open_now') : t('map.closed')}
          </Text>
        </View>
      )}
    </View>
  );
}
