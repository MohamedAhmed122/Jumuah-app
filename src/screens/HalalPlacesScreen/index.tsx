import { Text, View } from 'react-native';
import { useThemedStyles } from '@src/hooks/useTheme';
import { BusinessTabs } from './components/BusinessTabs';
import { CategoryChips } from './components/CategoryChips';
import { HalalCityModal } from './components/HalalCityModal';
import { HalalFiltersModal } from './components/HalalFiltersModal';
import { HalalPlacesHeader } from './components/HalalPlacesHeader';
import { HalalPlacesList } from './components/HalalPlacesList';
import { HalalPlacesSearch } from './components/HalalPlacesSearch';
import { HalalPlacesState } from './components/HalalPlacesState';
import { useHalalPlacesScreen } from './hooks/HalalPlacesScreen.hooks';
import { createContainerStyle, themedStyles } from './HalalPlacesScreen.styles';

export default function HalalPlacesScreen() {
  const styles = useThemedStyles(themedStyles);
  const { t, insets, data, city, business, filtering, filterActive, cards } = useHalalPlacesScreen();
  return (
    <View style={[styles.container, createContainerStyle(insets.top)]}>
      <HalalPlacesHeader city={city.selectedCity} onCityPress={city.openCity} t={t} />
      <BusinessTabs tabs={business.tabs} selected={business.section} onSelect={business.setSection} />
      <HalalPlacesSearch
        search={filtering.search}
        filterActive={filterActive}
        onSearchChange={filtering.setSearch}
        onFilterPress={filtering.openFilters}
        t={t}
      />
      <CategoryChips chips={business.chips} selectedId={business.categoryId} onSelect={business.setCategoryId} />
      <View style={styles.resultHeader}>
        <Text style={styles.resultCount}>{t('map.results_count', { count: cards.length })}</Text>
      </View>
      {data.loading ? <HalalPlacesState type="loading" t={t} /> : data.error ? (
        <HalalPlacesState type="error" onRetry={() => data.loadData(true)} t={t} />
      ) : (
        <HalalPlacesList places={cards} refreshing={data.refreshing} onRefresh={data.refresh} t={t} />
      )}
      <HalalFiltersModal
        visible={filtering.filterVisible}
        bottomInset={insets.bottom}
        filters={filtering.draftFilters}
        categories={data.categories}
        showFoodFilters={business.section === 'food'}
        resultCount={filtering.draftCount}
        setFilters={filtering.setDraftFilters}
        onClose={filtering.closeFilters}
        onReset={filtering.resetDraft}
        onApply={filtering.applyFilters}
        t={t}
      />
      <HalalCityModal
        visible={city.cityVisible}
        cities={city.cityOptions}
        selectedCity={city.selectedCity}
        onClose={city.closeCity}
        onCurrentCity={() => void city.useCurrentCity()}
        onSelectCity={(value) => void city.selectCity(value)}
        t={t}
      />
    </View>
  );
}
