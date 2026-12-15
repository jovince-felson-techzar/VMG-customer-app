import { getItem, removeItem } from '../utils/storage';
import { STORAGE_KEYS } from '../constants/config';

export const setupInterceptors = instance => {
  instance.interceptors.request.use(
    async config => {
      const token = await getItem(STORAGE_KEYS.AUTH_TOKEN);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    error => Promise.reject(error),
  );

  instance.interceptors.response.use(
    response => response,
    async error => {
      if (error.response?.status === 401) {
        await removeItem(STORAGE_KEYS.AUTH_TOKEN);
        await removeItem(STORAGE_KEYS.USER);
      }
      return Promise.reject(error);
    },
  );
};
