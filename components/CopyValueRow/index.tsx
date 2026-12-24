import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import { COPY_HIT_SLOP } from './CopyValueRow.constants';
import { themedStyles } from './CopyValueRow.styles';
import type { CopyValueRowProps } from './CopyValueRow.types';
import { useCopyValue } from './hooks/useCopyValue';

export function CopyValueRow({ label, value, displayValue }: CopyValueRowProps) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  const { t } = useTranslation();
  const { copied, copy } = useCopyValue(value);
  return (
    <View style={styles.row}>
      <View style={styles.text}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value} selectable>{displayValue ?? value}</Text>
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => void copy()}
        accessibilityRole="button"
        hitSlop={COPY_HIT_SLOP}
        activeOpacity={0.8}
      >
        <MaterialCommunityIcons name={copied ? 'check' : 'content-copy'} size={15} color={colors.onAccent} />
        <Text style={styles.buttonText}>{t(copied ? 'places.copied' : 'places.copy')}</Text>
      </TouchableOpacity>
    </View>
  );
}
