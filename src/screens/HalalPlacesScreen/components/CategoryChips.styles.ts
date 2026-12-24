import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  scroll: { flexGrow: 0, marginBottom: 12 },
  content: { paddingHorizontal: 16, gap: 8 },
  chip: {
    minHeight: 36, justifyContent: 'center', borderWidth: 1, borderColor: colors.border,
    borderRadius: 999, paddingHorizontal: 14, backgroundColor: colors.surface,
  },
  chipActive: { borderColor: colors.accent, backgroundColor: colors.accent },
  text: { color: colors.textSecondary, fontSize: 12, fontWeight: '700' },
  textActive: { color: colors.onAccent },
}));
