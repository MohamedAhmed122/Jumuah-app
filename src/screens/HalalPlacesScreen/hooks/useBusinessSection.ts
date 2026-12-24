import { useCallback, useMemo, useState } from 'react';
import type { TFunction } from 'i18next';
import type { BusinessCategory, BusinessSection, HalalPlace } from '@src/api/locations';
import { BUSINESS_SECTIONS, SECTION_LABEL_KEYS } from '../HalalPlacesScreen.constants';
import { sectionCategories } from '../HalalPlacesScreen.categories';
import type { CategoryChip, SectionTab } from '../HalalPlacesScreen.types';

export function useBusinessSection(places: HalalPlace[], categories: BusinessCategory[], t: TFunction) {
  const [section, setSectionState] = useState<BusinessSection>('food');
  const [categoryId, setCategoryId] = useState<string | null>(null);

  const setSection = useCallback((value: BusinessSection) => {
    setSectionState(value);
    setCategoryId(null);
  }, []);

  const tabs = useMemo((): SectionTab[] => BUSINESS_SECTIONS.map((value) => ({
    value, label: t(SECTION_LABEL_KEYS[value]),
  })), [t]);

  const chips = useMemo((): CategoryChip[] => [
    { id: null, label: t('places.all') },
    ...sectionCategories(categories, places, section).map((category) => ({ id: category.id, label: category.name })),
  ], [categories, places, section, t]);

  const activeCategoryId = chips.some((chip) => chip.id === categoryId) ? categoryId : null;

  return { section, setSection, tabs, chips, categoryId: activeCategoryId, setCategoryId };
}
