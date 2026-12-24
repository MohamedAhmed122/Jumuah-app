import type { DetailItem, ItemType } from './ItemDetailScreen.types';
import type { HalalPlace, Mosque } from '@src/api/locations';

export function htmlToPlainText(html: string): string {
  return html
    .replace(/<\/p>\s*<p>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

export function descriptionParagraphs(html?: string): string[] {
  if (!html) return [];
  return htmlToPlainText(html).split(/\n\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
}

export function buildDirectionsUrl(item: DetailItem): string {
  const encodedName = encodeURIComponent(item.name);
  return `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lng}&travelmode=driving&dir_action=navigate&query=${encodedName}`;
}

export function findItem(
  type: ItemType,
  id: string,
  mosques: Mosque[],
  halalPlaces: HalalPlace[],
): DetailItem | null {
  const items = type === 'mosque' ? mosques : halalPlaces;
  return items.find((item) => item.id === id) ?? null;
}

export function narrowItem(item: DetailItem | null, type?: ItemType) {
  return {
    mosque: type === 'mosque' ? item as Mosque : null,
    halalPlace: type === 'halal' ? item as HalalPlace : null,
  };
}
