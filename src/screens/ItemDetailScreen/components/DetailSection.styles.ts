import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  section: { gap: 12 },
  title: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
  body: { color: colors.textSecondary, fontSize: 14, lineHeight: 21 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8,
    borderRadius: 999, backgroundColor: colors.accentTint, borderWidth: 1, borderColor: colors.accentRing,
  },
  chipText: { color: colors.accent, fontSize: 12, fontWeight: '700' },
  line: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  lineText: { flex: 1, color: colors.textSecondary, fontSize: 14, lineHeight: 20 },
  primaryButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    minHeight: 48, borderRadius: 14, backgroundColor: colors.accent,
  },
  primaryButtonText: { color: colors.onAccent, fontSize: 15, fontWeight: '800' },
}));
