import { Text, TouchableOpacity, View } from 'react-native';
import type { BusinessSection } from '@src/api/locations';
import { useThemedStyles } from '@src/hooks/useTheme';
import type { SectionTab } from '../HalalPlacesScreen.types';
import { themedStyles } from './BusinessTabs.styles';

interface Props { tabs: SectionTab[]; selected: BusinessSection; onSelect: (section: BusinessSection) => void }

export function BusinessTabs({ tabs, selected, onSelect }: Props) {
  const styles = useThemedStyles(themedStyles);
  return (
    <View style={styles.row} accessibilityRole="tablist">
      {tabs.map((tab) => {
        const active = tab.value === selected;
        return (
          <TouchableOpacity
            key={tab.value}
            style={[styles.tab, active && styles.tabActive]}
            onPress={() => onSelect(tab.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            activeOpacity={0.85}
          >
            <Text style={[styles.text, active && styles.textActive]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
