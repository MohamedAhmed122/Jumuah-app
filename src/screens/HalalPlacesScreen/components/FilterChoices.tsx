import { Text, TouchableOpacity, View } from 'react-native';
import type { TFunction } from 'i18next';
import { useThemedStyles } from '@src/hooks/useTheme';
import type { SetFilters } from '../HalalPlacesScreen.types';
import { themedFilterStyles as themedStyles } from './HalalFiltersModal.styles';

interface CategoryProps { categories: string[]; selected: string[]; setFilters: SetFilters; t: TFunction }

export function FoodCategoryChoices({ categories, selected, setFilters, t }: CategoryProps) {
  const styles = useThemedStyles(themedStyles);
  return (
    <>
      <Text style={styles.sectionTitle}>{t('map.food_categories')}</Text>
      <View style={styles.chipGrid}>
        {categories.map((category) => {
          const active = selected.includes(category);
          return (
            <TouchableOpacity
              key={category}
              style={[styles.choiceChip, active && styles.choiceChipActive]}
              onPress={() => setFilters((current) => ({
                ...current,
                foodCategories: active
                  ? current.foodCategories.filter((item) => item !== category)
                  : [...current.foodCategories, category],
              }))}
            >
              <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{category}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </>
  );
}
