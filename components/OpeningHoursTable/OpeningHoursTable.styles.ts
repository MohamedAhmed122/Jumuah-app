import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  section: { gap: 12 },
  title: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
  table: {
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
    borderRadius: 14, paddingVertical: 4, overflow: 'hidden',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 14, paddingVertical: 9 },
  todayRow: { backgroundColor: colors.selectedFill },
  day: { color: colors.textSecondary, fontSize: 14 },
  todayText: { color: colors.accent, fontWeight: '700' },
  value: { color: colors.textPrimary, fontSize: 14, fontVariant: ['tabular-nums'] },
  closed: { color: colors.textMuted },
  legacy: { color: colors.textPrimary, fontSize: 14 },
}));
