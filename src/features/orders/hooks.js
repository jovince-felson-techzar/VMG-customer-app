import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { bookingOptionsStore, bookingStore } from './bookingStore';
import { TRIP_FILTERS } from './tripStatus';
import { orderService } from '../../services';

const SEARCH_DELAY_MS = 300;
const TRIPS_PAGE_SIZE = 50;

/**
 * The customer's trips for one Trips tab, from GET /bookings/me.
 * Searches on the backend (booking ID, truck no, city, place) as the user
 * types, and reloads each time the Trips tab comes into view.
 *
 * @param {string} filterKey - TRIP_FILTERS key
 * @param {string} search
 * @returns {{ trips: Array|null, total: number, error: Error|null, reload: Function }}
 *   trips is null until the first load finishes.
 */
export const useTrips = (filterKey, search) => {
  const [trips, setTrips] = useState(null);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);
  const latestRequest = useRef(0); // a slow answer for an older tab / search is ignored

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

  // Runs when the Trips tab comes into view (a booking may have changed
  // status) and again when the tab / search changes while it is in view.
  // The short pause avoids a request per keystroke.
  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(reload, SEARCH_DELAY_MS);
      return () => clearTimeout(timer);
    }, [reload]),
  );

  return { trips, total, error, reload };
};

/** The current new-booking draft; re-renders when it changes. */
export const useBookingDraft = () => useSyncExternalStore(bookingStore.subscribe, bookingStore.get);

/**
 * Booking options (goods types, limits, canBook, billing) from
 * GET /bookings/me/options. Refreshed each time a screen using it opens;
 * until then – or if the call fails – the defaults in bookingStore.js are used.
 *
 * @param {boolean} load - false = only read what is already loaded (no API call)
 * @returns {{ options: object, loaded: boolean }}
 */
export const useBookingOptions = (load = true) => {
  const options = useSyncExternalStore(bookingOptionsStore.subscribe, bookingOptionsStore.get);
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
      .catch(() => {
        // Offline / server error: keep the defaults; the backend still checks on submit.
      });
    return () => {
      active = false;
    };
  }, [load]);

  return { options, loaded };
};
