import { ScrollView, Text, TouchableOpacity } from 'react-native';
import { useThemedStyles } from '@src/hooks/useTheme';
import type { CategoryChip } from '../HalalPlacesScreen.types';
import { themedStyles } from './CategoryChips.styles';

interface Props { chips: CategoryChip[]; selectedId: string | null; onSelect: (id: string | null) => void }

export function CategoryChips({ chips, selectedId, onSelect }: Props) {
  const styles = useThemedStyles(themedStyles);
  if (chips.length <= 1) return null;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll} contentContainerStyle={styles.content}>
      {chips.map((chip) => {
        const active = chip.id === selectedId;
        return (
          <TouchableOpacity
            key={chip.id ?? 'all'}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(chip.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            activeOpacity={0.85}
          >
            <Text style={[styles.text, active && styles.textActive]}>{chip.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
