export type AppLanguage = 'en' | 'ru' | 'lt';

export const APP_LANGUAGES: AppLanguage[] = ['en', 'ru', 'lt'];

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  en: '🇬🇧 English',
  ru: '🇷🇺 Русский',
  lt: '🇱🇹 Lietuvių',
};

export const DATE_LOCALES: Record<AppLanguage, string> = {
  en: 'en-GB',
  lt: 'lt-LT',
  ru: 'ru-RU',
};

export function isAppLanguage(value: string | null): value is AppLanguage {
  return value === 'en' || value === 'ru' || value === 'lt';
}
