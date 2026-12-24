import { isAxiosError } from 'axios';

export function announcementPlainText(html: string): string {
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

export function announcementSummary(announcement: { excerpt?: string; descriptionHtml: string }): string {
  return announcement.excerpt?.trim() || announcementPlainText(announcement.descriptionHtml);
}

export function isNotFoundError(error: unknown): boolean {
  return isAxiosError(error) && error.response?.status === 404;
}
