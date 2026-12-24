import { useEffect } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import * as Notifications from 'expo-notifications';

import { parseAnnouncementPush, selectPushMosqueId } from '@src/notifications/announcementPush';
import { useSettingsStore } from '@src/stores/settingsStore';

function openAnnouncementPush(response: Notifications.NotificationResponse) {
  const { content } = response.notification.request;
  const push = parseAnnouncementPush(content.data);
  if (!push) return false;
  if (push.reason === 'class-ended') {
    router.push('/(tabs)/community');
    if (content.title || content.body) Alert.alert(content.title ?? '', content.body ?? '');
    return true;
  }
  const mosqueId = selectPushMosqueId(push, useSettingsStore.getState().preferredMosqueId);
  router.push({
    pathname: '/announcement/[id]',
    params: mosqueId ? { id: push.id, mosqueId } : { id: push.id },
  });
  return true;
}

export function useNotificationNavigation() {
  const hydrated = useSettingsStore((state) => state.hydrated);
  const onboardingComplete = useSettingsStore((state) => state.onboardingComplete);

  useEffect(() => {
    if (!hydrated || !onboardingComplete) return;
    const openAnnouncement = (response: Notifications.NotificationResponse | null) => {
      if (response && openAnnouncementPush(response)) void Notifications.clearLastNotificationResponse();
    };

    void Notifications.getLastNotificationResponseAsync().then(openAnnouncement);
    const subscription = Notifications.addNotificationResponseReceivedListener(openAnnouncement);
    return () => subscription.remove();
  }, [hydrated, onboardingComplete]);
}
