import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  button: {
    alignItems: 'center', borderColor: colors.border, borderRadius: 18, borderWidth: 2,
    height: 64, justifyContent: 'center', paddingHorizontal: 24,
  },
  buttonText: { color: colors.textPrimary, fontSize: 26, fontWeight: '700' },
  note: { color: colors.textSecondary, fontSize: 21, lineHeight: 26 },
  notes: { flex: 1, gap: 4 },
  row: { alignItems: 'center', flexDirection: 'row', gap: 20 },
  warning: { color: colors.warning },
}));
