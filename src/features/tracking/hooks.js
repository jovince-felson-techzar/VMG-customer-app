import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { orderService } from '../../services';
import { getTripStatus } from '../orders/tripStatus';

export const useOpenTrip = () => {
  const navigation = useNavigation();
  return useCallback(
    trip =>
      navigation.navigate(getTripStatus(trip.status).screen, {
        bookingId: trip.id,
        tripId: trip.code,
      }),
    [navigation],
  );
};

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

  useEffect(() => setTrip(null), [bookingId]);

  return { trip, error, reload };
};
