import { Text, View } from 'react-native';
import { useThemedStyles } from '@src/hooks/useTheme';
import type { TvSyncView } from '../TvPrayerScreen.sync';
import { TvFocusable } from './TvFocusable';
import { themedStyles } from './TvSyncRow.styles';

interface Props extends TvSyncView {
  onPress: () => void;
}

export function TvSyncRow({ label, problem, syncedLine, timetableLine, timetableWarning, onPress }: Props) {
  const styles = useThemedStyles(themedStyles);

  return (
    <View style={styles.row}>
      <TvFocusable onPress={onPress} accessibilityLabel={label}>
        <View style={styles.button}><Text style={styles.buttonText} numberOfLines={1}>{label}</Text></View>
      </TvFocusable>
      <View style={styles.notes}>
        <Text style={[styles.note, problem && styles.warning]} numberOfLines={2}>{problem ?? syncedLine}</Text>
        <Text style={[styles.note, timetableWarning && styles.warning]} numberOfLines={2}>{timetableLine}</Text>
      </View>
    </View>
  );
}
