import axiosInstance from '../api/axiosInstance';

/**
 * Push notification devices – backend `/api/devices`.
 * The app sends its Firebase (FCM) token after sign-in and removes it on sign-out.
 */
const notificationService = {
  /** Saves this phone's FCM token for the signed-in user. */
  registerDevice: (token, platform) => axiosInstance.post('/devices', { token, platform }),
  /** Stops push notifications to this phone for the signed-in user. */
  unregisterDevice: token => axiosInstance.delete('/devices', { data: { token } }),
};

export default notificationService;
