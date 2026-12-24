import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import { ICON_SIZE, STATUS_COLOR_KEYS, STATUS_ICONS } from './ClassScheduleSummary.constants';
import { themedStyles } from './ClassScheduleSummary.styles';
import type { ClassScheduleSummaryProps } from './ClassScheduleSummary.types';
import { useClassScheduleView } from './hooks/useClassScheduleView';

export function ClassScheduleSummary({ announcement, compact = false }: ClassScheduleSummaryProps) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  const view = useClassScheduleView(announcement);
  if (!view) return null;
  const iconSize = compact ? ICON_SIZE.compact : ICON_SIZE.large;
  const textStyle = compact ? styles.text : styles.textLarge;
  const toneColor = colors[STATUS_COLOR_KEYS[view.status.tone]];
  return (
    <View style={compact ? styles.container : styles.containerLarge}>
      {view.cancellation?.cancelledToday && (
        <View style={styles.badge}>
          <Text style={compact ? styles.badgeText : styles.badgeTextLarge}>{view.cancellation.text}</Text>
        </View>
      )}
      <View style={styles.row}>
        <MaterialCommunityIcons name="repeat" size={iconSize} color={colors.accentSoft} />
        <Text style={textStyle} numberOfLines={compact ? 2 : undefined}>{view.schedule}</Text>
      </View>
      <View style={styles.row}>
        <MaterialCommunityIcons name={STATUS_ICONS[view.status.tone]} size={iconSize} color={toneColor} />
        <Text style={[textStyle, styles[view.status.tone]]} numberOfLines={compact ? 2 : undefined}>{view.status.text}</Text>
      </View>
      {!!view.status.next && (
        <View style={styles.row}>
          <MaterialCommunityIcons name={STATUS_ICONS.normal} size={iconSize} color={colors.accent} />
          <Text style={[textStyle, styles.normal]} numberOfLines={compact ? 2 : undefined}>{view.status.next}</Text>
        </View>
      )}
      {!!view.cancellation && !view.cancellation.cancelledToday && (
        <View style={styles.row}>
          <MaterialCommunityIcons name="calendar-remove-outline" size={iconSize} color={colors.error} />
          <Text style={[textStyle, styles.cancelled]} numberOfLines={compact ? 2 : undefined}>{view.cancellation.text}</Text>
        </View>
      )}
    </View>
  );
}
