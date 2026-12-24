import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import type { TFunction } from 'i18next';
import { CopyValueRow } from '@components/CopyValueRow';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { DonationView } from '../ItemDetailScreen.types';
import { themedStyles } from './DetailSection.styles';

interface Props { donation: DonationView | null; onDonate: () => void; t: TFunction }

export function MosqueDonationSection({ donation, onDonate, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  if (!donation) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{t('places.support_mosque')}</Text>
      {!!donation.recipient && (
        <View style={styles.line}>
          <MaterialCommunityIcons name="account-outline" size={17} color={colors.accentSoft} />
          <Text style={styles.lineText}>{donation.recipient}</Text>
        </View>
      )}
      {!!donation.iban && (
        <CopyValueRow label={t('places.iban')} value={donation.iban} displayValue={donation.ibanDisplay ?? donation.iban} />
      )}
      {!!donation.note && <Text style={styles.body}>{donation.note}</Text>}
      {!!donation.paymentUrl && (
        <TouchableOpacity style={styles.primaryButton} onPress={onDonate} accessibilityRole="link" activeOpacity={0.85}>
          <MaterialCommunityIcons name="hand-heart-outline" size={19} color={colors.onAccent} />
          <Text style={styles.primaryButtonText}>{t('places.donate_online')}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
