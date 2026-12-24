import type { TFunction } from 'i18next';
import { DATE_LOCALES, type AppLanguage } from '@src/i18n/languages';
import { CLASS_WEEKDAYS } from './announcements.constants';
import type { Announcement, ClassSchedule, Weekday } from './announcements.types';

export interface ClassTextContext {
  language: AppLanguage;
  t: TFunction;
  today: string;
}

export type ClassStatusTone = 'normal' | 'paused' | 'muted';

export interface ClassStatusLine {
  next: string | null;
  text: string;
  tone: ClassStatusTone;
}

export interface ClassCancellationLine {
  cancelledToday: boolean;
  text: string;
}

export function parseDateKey(value: string): Date {
  const [year, month, day] = value.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

export function isClassAnnouncement(announcement: Announcement): boolean {
  return announcement.kind === 'class' && !!announcement.classSchedule;
}

function weekdayLabel(day: Weekday, language: AppLanguage): string {
  const reference = new Date(2024, 0, 1 + CLASS_WEEKDAYS.indexOf(day), 12);
  return reference.toLocaleDateString(DATE_LOCALES[language], { weekday: 'short' });
}

function shortDate(value: string, language: AppLanguage, withWeekday: boolean): string {
  return parseDateKey(value).toLocaleDateString(DATE_LOCALES[language], {
    ...(withWeekday ? { weekday: 'short' as const } : {}),
    day: 'numeric',
    month: 'short',
  });
}

export function joinLabels(labels: string[], t: TFunction): string {
  if (labels.length <= 1) return labels.join('');
  return `${labels.slice(0, -1).join(', ')} ${t('community.list_and')} ${labels[labels.length - 1]}`;
}

function timeRange(startTime: string, endTime?: string): string {
  return endTime ? `${startTime}–${endTime}` : startTime;
}

export function formatClassDays(schedule: ClassSchedule, context: ClassTextContext): string {
  if (CLASS_WEEKDAYS.every((day) => schedule.days.includes(day))) return context.t('community.class_every_day');
  const ordered = CLASS_WEEKDAYS.filter((day) => schedule.days.includes(day));
  const days = joinLabels(ordered.map((day) => weekdayLabel(day, context.language)), context.t);
  return context.t('community.class_every', { days });
}

export function formatClassSchedule(schedule: ClassSchedule, context: ClassTextContext): string {
  const parts = [formatClassDays(schedule, context), timeRange(schedule.startTime, schedule.endTime)];
  if (schedule.endDate) {
    parts.push(context.t('community.class_until', { date: shortDate(schedule.endDate, context.language, false) }));
  }
  return parts.join(' · ');
}

function nextSessionText(announcement: Announcement, context: ClassTextContext): string | null {
  const session = announcement.nextSession;
  if (!session) return null;
  const date = shortDate(session.date, context.language, true);
  return context.t('community.class_next', { date, time: session.startTime });
}

export function formatClassStatus(announcement: Announcement, context: ClassTextContext): ClassStatusLine {
  const { t, language } = context;
  const next = nextSessionText(announcement, context);
  if (announcement.classStatus === 'paused') {
    const backOn = announcement.pausedUntil
      ? ` · ${t('community.class_back_on', { date: shortDate(announcement.pausedUntil, language, true) })}`
      : '';
    return { text: `${t('community.class_on_hold')}${backOn}`, tone: 'paused', next };
  }
  if (!next) return { text: t('community.class_no_upcoming'), tone: 'muted', next: null };
  return { text: next, tone: 'normal', next: null };
}

export function formatClassCancellation(
  announcement: Announcement,
  context: ClassTextContext,
): ClassCancellationLine | null {
  const dates = announcement.cancelledDates ?? [];
  if (dates.includes(context.today)) return { cancelledToday: true, text: context.t('community.class_cancelled_today') };
  const upcoming = dates.filter((date) => date > context.today);
  if (upcoming.length === 0) return null;
  const labels = upcoming.map((date) => shortDate(date, context.language, true));
  return { cancelledToday: false, text: context.t('community.class_no_class_on', { dates: joinLabels(labels, context.t) }) };
}
