import axiosInstance from '../api/axiosInstance';

const customerService = {
  getRegistrationOptions: () =>
    axiosInstance.get('/customers/registration-options'),
  checkEmail: email =>
    axiosInstance.get('/customers/check-email', { params: { email } }),
  register: payload => axiosInstance.post('/customers/register', payload),
  getMine: () => axiosInstance.get('/customers/me'),
};

export default customerService;
