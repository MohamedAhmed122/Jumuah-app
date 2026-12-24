import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { buildOpeningHoursRows, zonedMoment } from '@src/api/locations';
import { useSettingsStore } from '@src/stores/settingsStore';
import type { OpeningHoursTableProps, OpeningHoursView } from '../OpeningHoursTable.types';
import { toRowView } from '../OpeningHoursTable.utils';

export function useOpeningHoursView({ openingHours, legacyHours, timeZone }: OpeningHoursTableProps): OpeningHoursView | null {
  const { t } = useTranslation();
  const language = useSettingsStore((state) => state.appLanguage);

  return useMemo(() => {
    if (openingHours && Object.keys(openingHours).length > 0) {
      const today = zonedMoment(new Date(), timeZone).weekday;
      const rows = buildOpeningHoursRows(openingHours, today)
        .map((row, index) => toRowView(row, index, language, t('map.closed')));
      return { rows, legacy: null };
    }
    const legacy = legacyHours?.trim();
    return legacy ? { rows: [], legacy: legacy.replace('-', ' – ') } : null;
  }, [openingHours, legacyHours, timeZone, language, t]);
}
