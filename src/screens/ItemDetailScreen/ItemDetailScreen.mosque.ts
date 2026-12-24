import type { TFunction } from 'i18next';
import { formatIban, isWebUrl, type ContactLinks, type Facility, type KhutbahLanguage, type Mosque } from '@src/api/locations';
import { FACILITY_ICONS, KHUTBAH_LANGUAGES } from './ItemDetailScreen.constants';
import type { DonationView, FacilityView } from './ItemDetailScreen.types';

function isFacility(value: string): value is Facility {
  return value in FACILITY_ICONS;
}

function isKhutbahLanguage(value: string): value is KhutbahLanguage {
  return KHUTBAH_LANGUAGES.some((language) => language === value);
}

export function buildFacilities(mosque: Mosque, t: TFunction): FacilityView[] {
  return (mosque.facilities ?? []).filter(isFacility).map((facility) => ({
    key: facility,
    icon: FACILITY_ICONS[facility],
    label: t(`places.facility_${facility}`),
  }));
}

export function buildKhutbahLine(mosque: Mosque, t: TFunction): string | null {
  const languages = (mosque.khutbahLanguages ?? []).filter(isKhutbahLanguage);
  if (languages.length === 0) return null;
  const names = languages.map((language) => t(`places.language_${language}`)).join(', ');
  return t('places.khutbah_languages', { languages: names });
}

export function buildDonation(mosque: Mosque): DonationView | null {
  const donation = mosque.donation;
  if (!donation) return null;
  const iban = donation.iban?.replace(/\s+/g, '').toUpperCase();
  const paymentUrl = isWebUrl(donation.paymentUrl) ? donation.paymentUrl : null;
  if (!iban && !paymentUrl) return null;
  return {
    recipient: donation.recipient?.trim() || null,
    iban: iban || null,
    ibanDisplay: iban ? formatIban(iban) : null,
    note: donation.note?.trim() || null,
    paymentUrl,
  };
}

export function buildMosqueContacts(mosque: Mosque): ContactLinks | null {
  const { email, website, instagram, facebook, phone } = mosque;
  if (!email && !website && !instagram && !facebook) return null;
  return { phone, email, website, instagram, facebook };
}
