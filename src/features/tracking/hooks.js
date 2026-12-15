import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { orderService } from '../../services';
import { getTripStatus } from '../orders/tripStatus';

/**
 * Returns `openTrip({ id, code, status })` – opens the detail screen for
 * the trip's status (orders/tripStatus.js).
 * Screen params: `bookingId` (for the API) and `tripId` (booking code shown, e.g. "TRP-00001").
 */
export const useOpenTrip = () => {
  const navigation = useNavigation();
  return useCallback(
    trip =>
      navigation.navigate(getTripStatus(trip.status).screen, { bookingId: trip.id, tripId: trip.code }),
    [navigation],
  );
};

/**
 * One booking from GET /bookings/me/:id, reloaded each time the screen
 * comes into view (the planner / driver may have moved it on).
 *
 * @returns {{ trip: object|null, error: Error|null, reload: Function }}
 */
export const useTrip = bookingId => {
  const [trip, setTrip] = useState(null);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (!bookingId) {
      setError(new Error('No booking'));
      return;
    }
    setError(null);
    try {
      const response = await orderService.getById(bookingId);
      setTrip(response.data?.data ?? null);
    } catch (loadError) {
      setError(loadError);
    }
  }, [bookingId]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  // Another booking opened on the same screen: don't show the old one meanwhile.
  useEffect(() => setTrip(null), [bookingId]);

  return { trip, error, reload };
};
