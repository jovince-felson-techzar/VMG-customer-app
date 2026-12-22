/**
 * VMG-BACKEND base URL.
 *   Real phone (same Wi-Fi as the laptop): http://<laptop Wi-Fi IP>:5000/api
 *     – find the IP with `ipconfig` (IPv4 Address under Wi-Fi); it can change
 *       when you reconnect to Wi-Fi.
 *   Android emulator: http://10.0.2.2:5000/api
 *   Production: the server's https:// URL
 */
export const API_BASE_URL = 'http://192.168.1.42:5000/api';

export const API_TIMEOUT = 15000;

export const SPLASH_DURATION = 2000;

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@customer-app/auth_token',
  USER: '@customer-app/user',
};
