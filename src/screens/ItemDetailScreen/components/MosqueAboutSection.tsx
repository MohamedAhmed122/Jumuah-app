import { Text, View } from 'react-native';
import type { TFunction } from 'i18next';
import { useThemedStyles } from '@src/hooks/useTheme';
import { themedStyles } from './DetailSection.styles';

interface Props { paragraphs: string[]; t: TFunction }

export function MosqueAboutSection({ paragraphs, t }: Props) {
  const styles = useThemedStyles(themedStyles);
  if (paragraphs.length === 0) return null;
  return (
    <View style={styles.section}>
      <Text style={styles.title}>{t('places.about')}</Text>
      {paragraphs.map((paragraph, index) => <Text key={index} style={styles.body}>{paragraph}</Text>)}
    </View>
  );
}
