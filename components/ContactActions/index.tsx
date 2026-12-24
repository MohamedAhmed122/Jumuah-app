import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import { themedStyles } from './ContactActions.styles';
import type { ContactActionsProps } from './ContactActions.types';
import { useContactActions } from './hooks/useContactActions';

export function ContactActions({ links }: ContactActionsProps) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  const { actions, open, title } = useContactActions(links);
  if (actions.length === 0) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.row}>
        {actions.map((action) => (
          <TouchableOpacity
            key={action.key}
            style={styles.button}
            onPress={() => void open(action.url)}
            accessibilityRole="link"
            accessibilityLabel={action.label}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name={action.icon} size={18} color={colors.accent} />
            <Text style={styles.label}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
