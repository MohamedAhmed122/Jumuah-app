import type { ComponentProps } from 'react';
import type { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ContactLinks, HalalPlace, Mosque } from '@src/api/locations';

export type ItemType = 'mosque' | 'halal';
export type DetailItem = Mosque | HalalPlace;
export type DetailIconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

export type ItemDetailRouteParams = {
  type: ItemType;
  id: string;
};

export interface ItemDetailData {
  item: DetailItem | null;
  mosque: Mosque | null;
  halalPlace: HalalPlace | null;
  type: ItemType | undefined;
  loading: boolean;
  error: boolean;
}

export interface FacilityView {
  icon: DetailIconName;
  key: string;
  label: string;
}

export interface DonationView {
  iban: string | null;
  ibanDisplay: string | null;
  note: string | null;
  paymentUrl: string | null;
  recipient: string | null;
}

export interface MosqueDetailView {
  aboutParagraphs: string[];
  contacts: ContactLinks | null;
  donation: DonationView | null;
  facilities: FacilityView[];
  khutbahLine: string | null;
}

export interface InfoRowView {
  icon: DetailIconName;
  key: string;
  label: string;
}

export interface PlaceDetailView {
  categories: string[];
  contacts: ContactLinks;
}
