import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12,
    borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
  },
  text: { flex: 1, gap: 2 },
  label: { color: colors.textSecondary, fontSize: 12 },
  value: { color: colors.textPrimary, fontSize: 15, fontWeight: '700', fontVariant: ['tabular-nums'] },
  button: {
    flexDirection: 'row', alignItems: 'center', gap: 5, minHeight: 36,
    paddingHorizontal: 12, borderRadius: 999, backgroundColor: colors.accent,
  },
  buttonText: { color: colors.onAccent, fontSize: 12, fontWeight: '800' },
}));
