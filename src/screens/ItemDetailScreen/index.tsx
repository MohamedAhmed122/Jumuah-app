import { ScrollView, View } from 'react-native';
import { useThemedStyles } from '@src/hooks/useTheme';
import { DetailHeading } from './components/DetailHeading';
import { DetailHero } from './components/DetailHero';
import { DetailNavigation } from './components/DetailNavigation';
import { DetailState } from './components/DetailState';
import { DirectionsButton } from './components/DirectionsButton';
import { InfoGrid } from './components/InfoGrid';
import { MosqueJummahSection } from './components/MosqueJummahSection';
import { MosqueSections } from './components/MosqueSections';
import { PlaceSections } from './components/PlaceSections';
import { useItemDetailScreen } from './hooks/ItemDetailScreen.hooks';
import { createScreenStyles, themedStyles } from './ItemDetailScreen.styles';

export default function ItemDetailScreen() {
  const styles = useThemedStyles(themedStyles);
  const screen = useItemDetailScreen();
  const { data, actions, insets, summary, t } = screen;
  if (data.loading) return <DetailState type="loading" topInset={insets.top} onBack={actions.goBack} t={t} />;
  if (data.error || !data.item) return <DetailState type="error" topInset={insets.top} onBack={actions.goBack} t={t} />;
  const dynamicStyles = createScreenStyles(insets.top, insets.bottom);
  return (
    <View style={[styles.container, dynamicStyles.container]}>
      <DetailNavigation onBack={actions.goBack} onShare={actions.share} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={dynamicStyles.content}>
        <DetailHero images={summary.gallery} type={data.type} width={screen.width} />
        <View style={styles.content}>
          <DetailHeading
            item={data.item}
            subtitle={summary.subtitle}
            type={data.type}
            openStatus={screen.openStatus}
            t={t}
          />
          <InfoGrid rows={summary.infoRows} />
          <MosqueJummahSection mosque={data.mosque} t={t} />
          <MosqueSections
            mosque={data.mosque}
            view={screen.mosqueDetail.view}
            onDonate={() => void screen.mosqueDetail.openDonation()}
            t={t}
          />
          <PlaceSections place={data.halalPlace} view={screen.placeDetail} description={screen.description} t={t} />
          {summary.canNavigate && <DirectionsButton onPress={actions.openDirections} t={t} />}
        </View>
      </ScrollView>
    </View>
  );
}
