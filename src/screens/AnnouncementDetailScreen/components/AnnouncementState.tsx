import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import type { TFunction } from 'i18next';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { AnnouncementStateType } from '../AnnouncementDetailScreen.types';
import { themedStyles } from './AnnouncementState.styles';

interface Props { type: AnnouncementStateType; onBack: () => void; t: TFunction }

export function AnnouncementState({ type, onBack, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  if (type === 'loading') {
    return <View style={styles.centered}><ActivityIndicator color={colors.accent} size="large" /></View>;
  }
  return (
    <View style={styles.centered}>
      <MaterialCommunityIcons
        name={type === 'missing' ? 'calendar-remove-outline' : 'wifi-off'}
        size={44}
        color={colors.textSecondary}
      />
      <Text style={styles.error}>{t(type === 'missing' ? 'community.no_longer_available' : 'errors.network')}</Text>
      <TouchableOpacity style={styles.button} onPress={onBack}>
        <Text style={styles.buttonText}>← {t('community.announcements')}</Text>
      </TouchableOpacity>
    </View>
  );
}
