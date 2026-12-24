import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  container: { gap: 6 },
  containerLarge: { gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  text: { flex: 1, fontSize: 11, lineHeight: 15, color: colors.textSecondary },
  textLarge: { flex: 1, fontSize: 15, lineHeight: 21, color: colors.textSecondary },
  normal: { color: colors.accent, fontWeight: '600' },
  paused: { color: colors.warning, fontWeight: '700' },
  muted: { color: colors.textMuted },
  cancelled: { color: colors.error, fontWeight: '600' },
  badge: {
    alignSelf: 'flex-start', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 8,
    backgroundColor: colors.error,
  },
  badgeText: { fontSize: 10, fontWeight: '800', color: colors.onAccent, textTransform: 'uppercase' },
  badgeTextLarge: { fontSize: 12, fontWeight: '800', color: colors.onAccent, textTransform: 'uppercase' },
}));
