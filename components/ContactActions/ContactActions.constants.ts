import type { ContactIconName, ContactKey } from './ContactActions.types';

export const CONTACT_ORDER: ContactKey[] = ['phone', 'whatsapp', 'email', 'website', 'instagram', 'facebook'];

export const CONTACT_ICONS: Record<ContactKey, ContactIconName> = {
  phone: 'phone-outline',
  whatsapp: 'whatsapp',
  email: 'email-outline',
  website: 'web',
  instagram: 'instagram',
  facebook: 'facebook',
};

export const CONTACT_LABEL_KEYS: Record<ContactKey, string> = {
  phone: 'places.call',
  whatsapp: 'places.whatsapp',
  email: 'places.email',
  website: 'places.website',
  instagram: 'places.instagram',
  facebook: 'places.facebook',
};
