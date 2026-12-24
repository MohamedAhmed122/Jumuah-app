import { useCallback, useMemo } from 'react';
import { Linking } from 'react-native';
import type { TFunction } from 'i18next';
import type { Mosque } from '@src/api/locations';
import type { MosqueDetailView } from '../ItemDetailScreen.types';
import { buildDonation, buildFacilities, buildKhutbahLine, buildMosqueContacts } from '../ItemDetailScreen.mosque';
import { descriptionParagraphs } from '../ItemDetailScreen.utils';

export function useMosqueDetailView(mosque: Mosque | null, t: TFunction) {
  const view = useMemo((): MosqueDetailView | null => {
    if (!mosque) return null;
    return {
      aboutParagraphs: descriptionParagraphs(mosque.descriptionHtml),
      contacts: buildMosqueContacts(mosque),
      donation: buildDonation(mosque),
      facilities: buildFacilities(mosque, t),
      khutbahLine: buildKhutbahLine(mosque, t),
    };
  }, [mosque, t]);

  const openDonation = useCallback(async () => {
    const url = view?.donation?.paymentUrl;
    if (!url) return;
    try {
      await Linking.openURL(url);
    } catch {
      return;
    }
  }, [view]);

  return { view, openDonation };
}
