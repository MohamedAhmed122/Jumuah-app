import type { TFunction } from 'i18next';
import { ContactActions } from '@components/ContactActions';
import { OpeningHoursTable } from '@components/OpeningHoursTable';
import type { Mosque } from '@src/api/locations';
import type { MosqueDetailView } from '../ItemDetailScreen.types';
import { MosqueAboutSection } from './MosqueAboutSection';
import { MosqueDonationSection } from './MosqueDonationSection';
import { MosqueFacilitiesSection } from './MosqueFacilitiesSection';

interface Props { mosque: Mosque | null; view: MosqueDetailView | null; onDonate: () => void; t: TFunction }

export function MosqueSections({ mosque, view, onDonate, t }: Props) {
  if (!mosque || !view) return null;
  return (
    <>
      <MosqueAboutSection paragraphs={view.aboutParagraphs} t={t} />
      {!!view.contacts && <ContactActions links={view.contacts} />}
      <MosqueFacilitiesSection facilities={view.facilities} khutbahLine={view.khutbahLine} t={t} />
      {!!mosque.openingHours && <OpeningHoursTable openingHours={mosque.openingHours} timeZone={mosque.timezone} />}
      <MosqueDonationSection donation={view.donation} onDonate={onDonate} t={t} />
    </>
  );
}
