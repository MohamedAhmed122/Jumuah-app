import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { announcementSummary, isClassAnnouncement } from '@src/api/announcements';
import { ClassScheduleSummary } from '@components/ClassScheduleSummary';
import { resolveMediaUrl } from '@src/api/media';
import { useThemeColors, useThemedStyles } from '@src/hooks/useTheme';
import type { AnnouncementCardProps } from '../CommunityScreen.types';
import { displayAnnouncementDate } from '../CommunityScreen.utils';
import { themedStyles } from './AnnouncementCard.styles';

export function AnnouncementCard({ item, locationName, onPress }: AnnouncementCardProps) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  const { t } = useTranslation();
  const location = item.locationType === 'outside'
    ? item.outsideLocation?.address
    : locationName || t('community.at_mosque');
  const isClass = isClassAnnouncement(item);
  const categoryLabel = item.category ?? (isClass ? t('community.class') : undefined);
  return (
    <TouchableOpacity style={[styles.card, item.isPinned && styles.pinnedCard]} onPress={onPress} activeOpacity={0.82}>
      {item.isPinned && <View style={styles.pinRail} />}
      {item.image ? <Image source={{ uri: resolveMediaUrl(item.image) }} style={styles.image} resizeMode="cover" /> : (
        <View style={styles.placeholder}>
          <MaterialCommunityIcons name="bulletin-board" size={24} color={colors.border} />
        </View>
      )}
      <View style={styles.body}>
        <View style={styles.meta}>
          {item.isPinned && <PinnedBadge label={t('community.pinned')} />}
          {!!categoryLabel && <Text style={styles.category} numberOfLines={1}>{categoryLabel}</Text>}
          <Text style={styles.date}>{displayAnnouncementDate(item.date)}</Text>
          {!!item.eventDate && (
            <View style={styles.event}>
              <MaterialCommunityIcons name="calendar-star" size={11} color={colors.accent} />
              <Text style={styles.eventText}>{t('community.event_date', { date: displayAnnouncementDate(item.eventDate) })}</Text>
            </View>
          )}
        </View>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        {isClass ? <ClassScheduleSummary announcement={item} compact /> : (
          <Text style={styles.description} numberOfLines={2}>{announcementSummary(item)}</Text>
        )}
        {!!location && <CardLocation outside={item.locationType === 'outside'} location={location} />}
      </View>
    </TouchableOpacity>
  );
}

function PinnedBadge({ label }: { label: string }) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  return <View style={styles.pinnedBadge}><MaterialCommunityIcons name="pin" size={11} color={colors.onAccent} /><Text style={styles.pinnedText}>{label}</Text></View>;
}

function CardLocation({ outside, location }: { outside: boolean; location: string }) {
  const styles = useThemedStyles(themedStyles);
  const colors = useThemeColors();
  return <View style={styles.location}><MaterialCommunityIcons name={outside ? 'map-marker-outline' : 'mosque'} size={14} color={colors.accentSoft} /><Text style={styles.locationText} numberOfLines={1}>{location}</Text></View>;
}
