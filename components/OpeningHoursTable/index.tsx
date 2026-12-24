import { Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useThemedStyles } from '@src/hooks/useTheme';
import { themedStyles } from './OpeningHoursTable.styles';
import type { OpeningHoursTableProps } from './OpeningHoursTable.types';
import { useOpeningHoursView } from './hooks/useOpeningHoursView';

export function OpeningHoursTable(props: OpeningHoursTableProps) {
  const styles = useThemedStyles(themedStyles);
  const { t } = useTranslation();
  const view = useOpeningHoursView(props);
  if (!view) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{t('places.opening_hours')}</Text>
      {view.legacy ? <Text style={styles.legacy}>{view.legacy}</Text> : (
        <View style={styles.table}>
          {view.rows.map((row) => (
            <View key={row.key} style={[styles.row, row.isToday && styles.todayRow]}>
              <Text style={[styles.day, row.isToday && styles.todayText]}>{row.label}</Text>
              <Text style={[styles.value, row.closed && styles.closed, row.isToday && styles.todayText]}>{row.value}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
