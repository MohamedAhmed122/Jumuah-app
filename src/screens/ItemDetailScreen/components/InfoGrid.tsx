import { View } from 'react-native';
import { useThemedStyles } from '@src/hooks/useTheme';
import type { InfoRowView } from '../ItemDetailScreen.types';
import { InfoRow } from './InfoRow';
import { themedStyles } from './InfoGrid.styles';

interface Props { rows: InfoRowView[] }

export function InfoGrid({ rows }: Props) {
  const styles = useThemedStyles(themedStyles);
  if (rows.length === 0) return null;
  return (
    <View style={styles.grid}>
      {rows.map((row) => <InfoRow key={row.key} icon={row.icon} label={row.label} />)}
    </View>
  );
}
