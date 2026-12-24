export const LOCATION_CACHE_VERSION = 6;

export const BUSINESS_SECTION_ALL = 'all';

export const LOCATION_ENDPOINTS = {
  businessCategories: '/locations/business-categories',
  halal: '/locations/halal',
  halalCategories: '/locations/halal/categories',
  mosquePrayerTimes: (mosqueId: string) => `/locations/mosques/${mosqueId}/prayer-times`,
  mosques: '/locations/mosques',
} as const;
