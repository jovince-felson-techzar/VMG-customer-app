import axiosInstance from '../api/axiosInstance';

/**
 * Customer bookings – backend `/api/bookings/me`.
 * Every call returns the axios response; the body is `{ success, message, data, meta? }`.
 */
const orderService = {
  /** New booking form: goods types, limits, billing, canBook / blockedReason, defaults. */
  getOptions: () => axiosInstance.get('/bookings/me/options'),
  /** Home: stats, active trip, canBook. */
  getHome: () => axiosInstance.get('/bookings/me/home'),

  /** Trips list. params: { page, limit, search, group: 'active'|'completed'|'cancelled', status: 'DELIVERED,…' } */
  getAll: params => axiosInstance.get('/bookings/me', { params }),
  /** One booking with routes, progress steps and timeline. */
  getById: id => axiosInstance.get(`/bookings/me/${id}`),
  /** payload: { loadingAt, routes: [{ pickups: [stop], dropoffs: [stop] }], load: { tonnage, goodsType, manpower }, notes? } */
  create: payload => axiosInstance.post('/bookings/me', payload),
  /** Edit (only while the planner has not reviewed it). Same payload as create. */
  update: (id, payload) => axiosInstance.put(`/bookings/me/${id}`, payload),
  /** reason is optional. */
  cancel: (id, reason) => axiosInstance.post(`/bookings/me/${id}/cancel`, { reason }),

  /* Saved places (Choose location). */
  /** params: { page, limit, search, favorite: 'true'|'false' } */
  getLocations: params => axiosInstance.get('/bookings/me/locations', { params }),
  /** payload: { address, city, state, locationName?, postalCode?, latitude?, longitude?, contactName?, contactPhone?, isFavorite? } */
  createLocation: payload => axiosInstance.post('/bookings/me/locations', payload),
  updateLocation: (id, payload) => axiosInstance.put(`/bookings/me/locations/${id}`, payload),
  removeLocation: id => axiosInstance.delete(`/bookings/me/locations/${id}`),

  /** "Choose on map": pin position → { locationName, address, city, state, postalCode, latitude, longitude }. */
  reverseGeocode: (lat, lng) => axiosInstance.get('/bookings/me/geocode/reverse', { params: { lat, lng } }),
};

export default orderService;
