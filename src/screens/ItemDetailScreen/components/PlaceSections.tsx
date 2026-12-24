import type { TFunction } from 'i18next';
import { ContactActions } from '@components/ContactActions';
import { OpeningHoursTable } from '@components/OpeningHoursTable';
import type { HalalPlace } from '@src/api/locations';
import type { PlaceDetailView } from '../ItemDetailScreen.types';
import { HalalDetailsSection } from './HalalDetailsSection';

interface Props { place: HalalPlace | null; view: PlaceDetailView | null; description: string | null; t: TFunction }

export function PlaceSections({ place, view, description, t }: Props) {
  if (!place || !view) return null;
  return (
    <>
      <HalalDetailsSection place={place} categories={view.categories} description={description} t={t} />
      <OpeningHoursTable openingHours={place.openingHours} legacyHours={place.hours} />
      <ContactActions links={view.contacts} />
    </>
  );
}
