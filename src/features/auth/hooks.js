import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authService, customerService } from '../../services';
import { getItem, removeItem, setItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../constants/config';
import { registrationStore } from './registrationStore';
import { sessionStore } from './sessionStore';
import {
  buildRegistrationPayload,
  getRegistrationErrorMessage,
} from './registrationPayload';
import { bookingOptionsStore, bookingStore } from '../orders/bookingStore';
import { unregisterPushToken } from '../../hooks/usePushNotifications';

const isCustomer = user => user?.role?.slug === 'customer' && !!user.customer;

const homeRoutes = user =>
  user.customer.canBook
    ? [{ name: 'MainTabs' }]
    : [{ name: 'Login' }, { name: 'PendingApproval' }];

const startSession = async (user, token) => {
  if (token) {
    await setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  }
  await setItem(STORAGE_KEYS.USER, user);
  sessionStore.setUser(user);
  bookingStore.reset();
  bookingOptionsStore.reset();
};

const endSession = async () => {
  await removeItem(STORAGE_KEYS.AUTH_TOKEN);
  await removeItem(STORAGE_KEYS.USER);
  sessionStore.clear();
  bookingStore.reset();
  bookingOptionsStore.reset();
};

export const useSession = () =>
  useSyncExternalStore(sessionStore.subscribe, sessionStore.get);

export const useCustomer = () => useSession().user?.customer ?? null;

export const useCustomerProfile = () => {
  const { user, profile } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await customerService.getMine();
      sessionStore.setProfile(response.data?.data ?? null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user && !profile) {
      refresh();
    }
  }, [user, profile, refresh]);

  return { profile, loading, error, refresh };
};

export const restoreSession = async navigation => {
  const token = await getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (token) {
    try {
      const response = await authService.me();
      const user = response.data?.data;
      if (isCustomer(user)) {
        await startSession(user);
        navigation.reset({
          index: homeRoutes(user).length - 1,
          routes: homeRoutes(user),
        });
        return;
      }
    } catch (error) {
      if (error.response?.status !== 401) {
        navigation.replace('Login');
        return;
      }
    }
    await endSession();
  }
  navigation.replace('Login');
};

export const refreshUser = async () => {
  const response = await authService.me();
  const user = response.data?.data;
  if (isCustomer(user)) {
    await setItem(STORAGE_KEYS.USER, user);
    sessionStore.setUser(user);
  }
  return user;
};

export const useSignOut = () => {
  const navigation = useNavigation();
  return useCallback(
    async ({ navigate = true } = {}) => {
      if (!sessionStore.get().user) {
        return;
      }
      await unregisterPushToken();
      await authService.logout().catch(() => {});
      await endSession();
      if (navigate) {
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      }
    },
    [navigation],
  );
};

export const useRegistrationField = key => {
  const getSnapshot = useCallback(() => registrationStore.get(key), [key]);
  const value = useSyncExternalStore(registrationStore.subscribe, getSnapshot);
  const setValue = useCallback(next => registrationStore.set(key, next), [key]);
  return [value, setValue];
};

export const useSignIn = () => {
  const navigation = useNavigation();
  const [signingIn, setSigningIn] = useState(false);

  const signIn = useCallback(
    async (email, password) => {
      const credentials = { email: email.trim(), password };
      if (!credentials.email || !credentials.password) {
        Alert.alert('Sign in', 'Enter your email address and password.');
        return;
      }

      setSigningIn(true);
      try {
        const response = await authService.login(credentials);
        const { token, user } = response.data?.data ?? {};

        if (!isCustomer(user)) {
          Alert.alert('Sign in', 'This account is not a customer account.');
          return;
        }

        await startSession(user, token);

        if (user.customer.canBook) {
          navigation.reset({ index: 0, routes: [{ name: 'MainTabs' }] });
        } else {
          navigation.navigate('PendingApproval');
        }
      } catch (error) {
        Alert.alert(
          'Sign in failed',
          getRegistrationErrorMessage(error, credentials),
        );
      } finally {
        setSigningIn(false);
      }
    },
    [navigation],
  );

  return [signIn, signingIn];
};

export const useEmailCheck = () => {
  const [checking, setChecking] = useState(false);

  const checkEmail = useCallback(async () => {
    const values = registrationStore.getAll();
    const email = values.email?.trim();
    if (!email) {
      Alert.alert(
        'Email address is required',
        'Enter the email address you will sign in with.',
      );
      return false;
    }

    setChecking(true);
    try {
      const response = await customerService.checkEmail(email);
      if (!response.data?.data?.available) {
        Alert.alert(
          'Email already registered',
          'Sign in with this email, or use a different one.',
        );
        return false;
      }
      return true;
    } catch (error) {
      Alert.alert(
        'Check your details',
        getRegistrationErrorMessage(error, values),
      );
      return false;
    } finally {
      setChecking(false);
    }
  }, []);

  return [checkEmail, checking];
};

export const useRegistrationSubmit = customerType => {
  const navigation = useNavigation();
  const [submitting, setSubmitting] = useState(false);

  const submit = useCallback(async () => {
    const values = registrationStore.getAll();
    setSubmitting(true);
    try {
      const response = await customerService.register(
        buildRegistrationPayload(customerType, values),
      );
      navigation.navigate('RegistrationSubmitted', {
        customer: response.data?.data,
      });
    } catch (error) {
      Alert.alert(
        'Registration not submitted',
        getRegistrationErrorMessage(error, values),
      );
    } finally {
      setSubmitting(false);
    }
  }, [customerType, navigation]);

  return [submit, submitting];
};
