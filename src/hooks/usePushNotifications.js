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

/**
 * Push notifications (Firebase Cloud Messaging).
 *
 *   App closed / in background → Android shows the notification itself.
 *   App open                   → FCM does not show it, so it is shown with notify-kit.
 *   Tap                        → opens the trip's detail screen.
 *
 * The backend sends `data: { type: 'BOOKING_STATUS', bookingId, status }`.
 */

// Must match ANDROID_CHANNEL_ID in VMG-BACKEND notification.service.js.
const CHANNEL_ID = 'trip-updates';

// Set while the main app is open; taps that arrive earlier wait in `pendingTap`.
let openFromTap = null;
let pendingTap = null;
// The notification that started the app is handled once, not again after re-login.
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

/** Call once in index.js, before the app is registered. */
export const registerPushBackgroundHandlers = () => {
  // Notification messages are shown by Android itself; nothing else to do in the background.
  setBackgroundMessageHandler(getMessaging(), async () => {});
  // Tap on a notification shown while the app was open, after the app went to the background.
  notifee.onBackgroundEvent(async ({ type, detail }) => {
    if (type === EventType.PRESS) {
      handleTap(detail.notification?.data);
    }
  });
};

/** Sign-out: stop pushes to this phone. Call while the auth token is still saved. */
export const unregisterPushToken = async () => {
  try {
    const messaging = getMessaging();
    const token = await getToken(messaging);
    await notificationService.unregisterDevice(token);
    await deleteToken(messaging);
  } catch {
    // Signing out still works; the backend drops dead tokens by itself.
  }
};

/**
 * Main app (signed-in customer): asks for permission, sends the FCM token to
 * the backend and handles incoming notifications and taps.
 */
export const usePushNotifications = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const messaging = getMessaging();

    openFromTap = data =>
      navigation.navigate(getTripStatus(data.status).screen, { bookingId: Number(data.bookingId) });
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
      // Android 13+ shows the "Allow notifications?" dialog (only the first time).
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
