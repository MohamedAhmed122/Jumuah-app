import { emailUrl, isWebUrl, phoneUrl, whatsappUrl, type ContactLinks } from '@src/api/locations';
import type { ContactKey } from './ContactActions.types';

export function contactUrl(key: ContactKey, links: ContactLinks): string | null {
  const value = links[key]?.trim();
  if (!value) return null;
  if (key === 'phone') return phoneUrl(value);
  if (key === 'whatsapp') return whatsappUrl(value);
  if (key === 'email') return emailUrl(value);
  return isWebUrl(value) ? value : null;
}
