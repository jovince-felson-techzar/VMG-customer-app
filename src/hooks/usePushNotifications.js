import { useEffect } from 'react';
import { Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  deleteToken,
  getInitialNotification,
  getMessaging,
  getToken,
  onMessage,
  onNotificationOpenedApp,
  onTokenRefresh,
  setBackgroundMessageHandler,
} from '@react-native-firebase/messaging';
import notifee, { AndroidImportance, EventType } from 'react-native-notify-kit';
import { notificationService } from '../services';
import { getTripStatus } from '../features/orders/tripStatus';

const CHANNEL_ID = 'trip-updates';

let openFromTap = null;
let pendingTap = null;
let initialHandled = false;

const handleTap = data => {
  if (data?.type !== 'BOOKING_STATUS' || !data.bookingId) {
    return;
  }
  if (openFromTap) {
    openFromTap(data);
  } else {
    pendingTap = data;
  }
};

const showInApp = async remoteMessage => {
  const { notification, data } = remoteMessage;
  if (!notification) {
    return;
  }
  await notifee.displayNotification({
    title: notification.title,
    body: notification.body,
    data,
    android: { channelId: CHANNEL_ID, pressAction: { id: 'default' } },
  });
};

const sendToken = token =>
  notificationService.registerDevice(token, Platform.OS).catch(() => {
    // Tried again on the next app start.
  });

export const registerPushBackgroundHandlers = () => {
  setBackgroundMessageHandler(getMessaging(), async () => {});
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    if (type === EventType.PRESS) {
      handleTap(detail.notification?.data);
    }
  });
};

export const unregisterPushToken = async () => {
  try {
    const messaging = getMessaging();
    const token = await getToken(messaging);
    await notificationService.unregisterDevice(token);
    await deleteToken(messaging);
  } catch {}
};

export const usePushNotifications = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const messaging = getMessaging();

    openFromTap = data =>
      navigation.navigate(getTripStatus(data.status).screen, {
        bookingId: Number(data.bookingId),
      });
    if (pendingTap) {
      openFromTap(pendingTap);
      pendingTap = null;
    }

    const setUp = async () => {
      await notifee.createChannel({
        id: CHANNEL_ID,
        name: 'Trip updates',
        importance: AndroidImportance.HIGH,
      });
      await notifee.requestPermission();
      await sendToken(await getToken(messaging));
    };
    setUp().catch(() => {
      // No Play services / no network: the app works without push.
    });

    if (!initialHandled) {
      initialHandled = true;
      // App was closed and opened by tapping a notification.
      getInitialNotification(messaging)
        .then(message => message && handleTap(message.data))
        .catch(() => {});
      notifee
        .getInitialNotification()
        .then(initial => initial && handleTap(initial.notification?.data))
        .catch(() => {});
    }

    const unsubscribers = [
      onTokenRefresh(messaging, sendToken),
      onMessage(messaging, message => showInApp(message).catch(() => {})),
      onNotificationOpenedApp(messaging, message => handleTap(message.data)),
      notifee.onForegroundEvent(({ type, detail }) => {
        if (type === EventType.PRESS) {
          handleTap(detail.notification?.data);
        }
      }),
    ];

    return () => {
      unsubscribers.forEach(unsubscribe => unsubscribe());
      openFromTap = null;
    };
  }, [navigation]);
};
