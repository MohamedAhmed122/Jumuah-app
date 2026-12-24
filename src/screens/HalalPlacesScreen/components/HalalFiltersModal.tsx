import { Modal, Pressable, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import type { TFunction } from 'i18next';
import { useThemedStyles } from '@src/hooks/useTheme';
import type { Filters, SetFilters } from '../HalalPlacesScreen.types';
import { FoodCategoryChoices } from './FilterChoices';
import { FilterPreferences } from './FilterPreferences';
import { createSheetStyle, themedFilterStyles as themedStyles } from './HalalFiltersModal.styles';

interface Props {
  visible: boolean;
  bottomInset: number;
  filters: Filters;
  categories: string[];
  showFoodFilters: boolean;
  resultCount: number;
  setFilters: SetFilters;
  onClose: () => void;
  onReset: () => void;
  onApply: () => void;
  t: TFunction;
}

export function HalalFiltersModal(props: Props) {
  const styles = useThemedStyles(themedStyles);
  const { visible, bottomInset, filters, categories, showFoodFilters, resultCount } = props;
  const { setFilters, onClose, onReset, onApply, t } = props;
  const showCuisines = showFoodFilters && categories.length > 0;
  return (
    <Modal transparent visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={[styles.sheet, createSheetStyle(bottomInset)]}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <Text style={styles.title}>{t('map.filters')}</Text>
            <TouchableOpacity onPress={onReset}><Text style={styles.reset}>{t('map.reset')}</Text></TouchableOpacity>
          </View>
          <ScrollView showsVerticalScrollIndicator={false}>
            {showCuisines && (
              <FoodCategoryChoices categories={categories} selected={filters.foodCategories} setFilters={setFilters} t={t} />
            )}
            <FilterPreferences
              filters={filters}
              setFilters={setFilters}
              showFoodFilters={showFoodFilters}
              leadingDivider={showCuisines}
              t={t}
            />
          </ScrollView>
          <TouchableOpacity style={styles.showButton} onPress={onApply}>
            <Text style={styles.showButtonText}>{t('map.show_results', { count: resultCount })}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}
