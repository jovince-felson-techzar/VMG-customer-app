import axiosInstance from '../api/axiosInstance';

const orderService = {
  getOptions: () => axiosInstance.get('/bookings/me/options'),
  getHome: () => axiosInstance.get('/bookings/me/home'),

  getAll: params => axiosInstance.get('/bookings/me', { params }),
  getById: id => axiosInstance.get(`/bookings/me/${id}`),
  create: payload => axiosInstance.post('/bookings/me', payload),
  update: (id, payload) => axiosInstance.put(`/bookings/me/${id}`, payload),
  cancel: (id, reason) =>
    axiosInstance.post(`/bookings/me/${id}/cancel`, { reason }),

  getLocations: params =>
    axiosInstance.get('/bookings/me/locations', { params }),
  createLocation: payload =>
    axiosInstance.post('/bookings/me/locations', payload),
  updateLocation: (id, payload) =>
    axiosInstance.put(`/bookings/me/locations/${id}`, payload),
  removeLocation: id => axiosInstance.delete(`/bookings/me/locations/${id}`),

  reverseGeocode: (lat, lng) =>
    axiosInstance.get('/bookings/me/geocode/reverse', { params: { lat, lng } }),
};

export default orderService;
