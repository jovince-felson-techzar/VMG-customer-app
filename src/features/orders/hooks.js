import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { bookingOptionsStore, bookingStore } from './bookingStore';
import { TRIP_FILTERS } from './tripStatus';
import { orderService } from '../../services';

const SEARCH_DELAY_MS = 300;
const TRIPS_PAGE_SIZE = 50;

export const useTrips = (filterKey, search) => {
  const [trips, setTrips] = useState(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);
  const latestRequest = useRef(0);

  const reload = useCallback(async () => {
    const filter = TRIP_FILTERS.find(item => item.key === filterKey);
    const request = (latestRequest.current += 1);
    try {
      const response = await orderService.getAll({
        ...filter?.query,
        search: search || undefined,
        limit: TRIPS_PAGE_SIZE,
      });
      if (request === latestRequest.current) {
        setTrips(response.data?.data ?? []);
        setTotal(response.data?.meta?.total ?? 0);
        setError(null);
      }
    } catch (loadError) {
      if (request === latestRequest.current) {
        setError(loadError);
      }
    }
  }, [filterKey, search]);

  // Other tab: show the loader, not the previous tab's trips.
  useEffect(() => {
    setTrips(null);
  }, [filterKey]);

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(reload, SEARCH_DELAY_MS);
      return () => clearTimeout(timer);
    }, [reload]),
  );

  return { trips, total, error, reload };
};

export const useBookingDraft = () =>
  useSyncExternalStore(bookingStore.subscribe, bookingStore.get);

export const useBookingOptions = (load = true) => {
  const options = useSyncExternalStore(
    bookingOptionsStore.subscribe,
    bookingOptionsStore.get,
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!load) {
      return undefined;
    }
    let active = true;
    orderService
      .getOptions()
      .then(response => {
        if (active) {
          bookingOptionsStore.set(response.data?.data);
          setLoaded(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [load]);

  return { options, loaded };
};
