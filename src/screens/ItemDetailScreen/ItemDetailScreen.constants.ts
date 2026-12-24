import type { Facility, KhutbahLanguage } from '@src/api/locations';
import type { DetailIconName } from './ItemDetailScreen.types';

export const FACILITY_ICONS: Record<Facility, DetailIconName> = {
  parking: 'parking',
  'sisters-area': 'human-female',
  wudu: 'water-outline',
  wheelchair: 'wheelchair-accessibility',
  library: 'bookshelf',
  'kids-area': 'human-child',
  classes: 'school-outline',
  'funeral-services': 'flower-outline',
};

export const KHUTBAH_LANGUAGES: readonly KhutbahLanguage[] = ['ar', 'lt', 'en', 'ru', 'tr'];
