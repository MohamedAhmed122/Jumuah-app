import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, ScrollView, View } from 'react-native';
import { resolveMediaUrl } from '@src/api/media';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { ItemType } from '../ItemDetailScreen.types';
import { createSlideStyle, themedStyles } from './DetailHero.styles';

interface Props { images: string[]; type?: ItemType; width: number }

export function DetailHero({ images, type, width }: Props) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  if (images.length === 1) {
    return <Image source={{ uri: resolveMediaUrl(images[0]) }} style={styles.hero} resizeMode="cover" />;
  }
  if (images.length > 1) {
    const slideStyle = createSlideStyle(width);
    return (
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {images.map((uri, index) => (
          <Image key={`${index}:${uri}`} source={{ uri: resolveMediaUrl(uri) }} style={[styles.hero, slideStyle.slide]} resizeMode="cover" />
        ))}
      </ScrollView>
    );
  }
  return (
    <View style={styles.placeholder}>
      <MaterialCommunityIcons
        name={type === 'mosque' ? 'mosque' : 'storefront-outline'}
        size={56}
        color={colors.border}
      />
    </View>
  );
}
