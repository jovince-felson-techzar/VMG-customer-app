import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { orderService } from '../../services';

/**
 * Home data from GET /bookings/me/home – stats and the active trip of the
 * signed-in customer. Reloaded each time Home comes into view.
 *
 * @returns {{ home: object|null, error: Error|null, reload: Function }}
 *   home: { stats: { tripsThisMonth, awaitingPod, unpaidInvoices }, activeTrip, activeTripCount, … }
 */
export const useCustomerHome = () => {
  const [home, setHome] = useState(null);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    try {
      const response = await orderService.getHome();
      setHome(response.data?.data ?? null);
      setError(null);
    } catch (loadError) {
      setError(loadError);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  return { home, error, reload };
};
