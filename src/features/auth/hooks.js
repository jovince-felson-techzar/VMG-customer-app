import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { authService, customerService } from '../../services';
import { getItem, removeItem, setItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../constants/config';
import { registrationStore } from './registrationStore';
import { sessionStore } from './sessionStore';
import { buildRegistrationPayload, getRegistrationErrorMessage } from './registrationPayload';
import { bookingOptionsStore, bookingStore } from '../orders/bookingStore';
import { unregisterPushToken } from '../../hooks/usePushNotifications';

/* ── Session ───────────────────────────────────────────────── */

const isCustomer = user => user?.role?.slug === 'customer' && !!user.customer;

/** Approved customers open the main app, others the pending-approval home. */
const homeRoutes = user =>
  user.customer.canBook
    ? [{ name: 'MainTabs' }]
    : [{ name: 'Login' }, { name: 'PendingApproval' }];

/** Starts a session for `user` (new account → no data from the previous one). */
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

/** The whole session `{ user, profile }`; re-renders when it changes. */
export const useSession = () => useSyncExternalStore(sessionStore.subscribe, sessionStore.get);

/** Short account summary of the signed-in customer (`user.customer`). */
export const useCustomer = () => useSession().user?.customer ?? null;

/**
 * Full profile of the signed-in customer (GET /customers/me).
 * Loaded once per session; `refresh()` reloads it.
 */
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

/**
 * App start: with a saved token, checks it (GET /auth/me) and opens the
 * customer's home; otherwise – or when the token is no longer valid – Login.
 */
export const restoreSession = async navigation => {
  const token = await getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (token) {
    try {
      const response = await authService.me();
      const user = response.data?.data;
      if (isCustomer(user)) {
        await startSession(user);
        navigation.reset({ index: homeRoutes(user).length - 1, routes: homeRoutes(user) });
        return;
      }
    } catch (error) {
      if (error.response?.status !== 401) {
        // Server unreachable: keep the token, the user can sign in again.
        navigation.replace('Login');
        return;
      }
    }
    await endSession();
  }
  navigation.replace('Login');
};

/** Reloads the signed-in user (GET /auth/me), e.g. to see a new approval status. */
export const refreshUser = async () => {
  const response = await authService.me();
  const user = response.data?.data;
  if (isCustomer(user)) {
    await setItem(STORAGE_KEYS.USER, user);
    sessionStore.setUser(user);
  }
  return user;
};

/**
 * Sign out: tells the API, forgets the token and the customer's data, opens Login.
 * `signOut({ navigate: false })` only clears the session (the caller navigates).
 */
export const useSignOut = () => {
  const navigation = useNavigation();
  return useCallback(
    async ({ navigate = true } = {}) => {
      if (!sessionStore.get().user) {
        return;
      }
      // Tell the API while the token is still saved, then forget everything.
      await unregisterPushToken();
      await authService.logout().catch(() => {
        // Signing out locally is enough when the server can't be reached.
      });
      await endSession();
      if (navigate) {
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      }
    },
    [navigation],
  );
};

/* ── Registration ──────────────────────────────────────────── */

/**
 * Read / write one registration field: `[value, setValue]`.
 * The component re-renders only when THIS field changes.
 */
export const useRegistrationField = key => {
  const getSnapshot = useCallback(() => registrationStore.get(key), [key]);
  const value = useSyncExternalStore(registrationStore.subscribe, getSnapshot);
  const setValue = useCallback(next => registrationStore.set(key, next), [key]);
  return [value, setValue];
};

/**
 * Sign in (POST /auth/login): saves the token + user, then opens
 * the main app (approved customer) or the pending-approval home.
 * Returns `[signIn, signingIn]`.
 */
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

        // This app is for customers only (drivers and staff use their own apps).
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
        Alert.alert('Sign in failed', getRegistrationErrorMessage(error, credentials));
      } finally {
        setSigningIn(false);
      }
    },
    [navigation],
  );

  return [signIn, signingIn];
};

/**
 * Step 1: checks the email is not registered yet (GET /customers/check-email).
 * Returns `[checkEmail, checking]`; checkEmail() resolves true when the user can continue.
 */
export const useEmailCheck = () => {
  const [checking, setChecking] = useState(false);

  const checkEmail = useCallback(async () => {
    const values = registrationStore.getAll();
    const email = values.email?.trim();
    if (!email) {
      Alert.alert('Email address is required', 'Enter the email address you will sign in with.');
      return false;
    }

    setChecking(true);
    try {
      const response = await customerService.checkEmail(email);
      if (!response.data?.data?.available) {
        Alert.alert('Email already registered', 'Sign in with this email, or use a different one.');
        return false;
      }
      return true;
    } catch (error) {
      Alert.alert('Check your details', getRegistrationErrorMessage(error, values));
      return false;
    } finally {
      setChecking(false);
    }
  }, []);

  return [checkEmail, checking];
};

/**
 * Last step: sends the whole form (POST /customers/register) and opens
 * the "Registration submitted" screen. Returns `[submit, submitting]`.
 *
 * @param {'COMPANY'|'INDIVIDUAL'} customerType
 */
export const useRegistrationSubmit = customerType => {
  const navigation = useNavigation();
  const [submitting, setSubmitting] = useState(false);

  const submit = useCallback(async () => {
    const values = registrationStore.getAll();
    setSubmitting(true);
    try {
      const response = await customerService.register(buildRegistrationPayload(customerType, values));
      navigation.navigate('RegistrationSubmitted', { customer: response.data?.data });
    } catch (error) {
      Alert.alert('Registration not submitted', getRegistrationErrorMessage(error, values));
    } finally {
      setSubmitting(false);
    }
  }, [customerType, navigation]);

  return [submit, submitting];
};
