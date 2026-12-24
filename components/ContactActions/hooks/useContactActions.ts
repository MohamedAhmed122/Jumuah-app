import { useCallback, useMemo } from 'react';
import { Linking } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { ContactLinks } from '@src/api/locations';
import { CONTACT_ICONS, CONTACT_LABEL_KEYS, CONTACT_ORDER } from '../ContactActions.constants';
import type { ContactActionView } from '../ContactActions.types';
import { contactUrl } from '../ContactActions.utils';

export function useContactActions(links: ContactLinks) {
  const { t } = useTranslation();
  const actions = useMemo(() => CONTACT_ORDER.flatMap((key): ContactActionView[] => {
    const url = contactUrl(key, links);
    return url ? [{ key, url, icon: CONTACT_ICONS[key], label: t(CONTACT_LABEL_KEYS[key]) }] : [];
  }), [links, t]);

  const open = useCallback(async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      return;
    }
  }, []);

  return { actions, open, title: t('places.contact') };
}
