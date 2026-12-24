import { createThemedStyles } from '@src/theme';

export const themedStyles = createThemedStyles((colors) => ({
  row: {
    flexDirection: 'row', marginHorizontal: 16, marginBottom: 12, padding: 4, gap: 4,
    borderRadius: 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface,
  },
  tab: { flex: 1, minHeight: 40, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  tabActive: { backgroundColor: colors.accent },
  text: { color: colors.textSecondary, fontSize: 14, fontWeight: '700' },
  textActive: { color: colors.onAccent },
}));
