import axiosInstance from '../api/axiosInstance';

const authService = {
  login: credentials => axiosInstance.post('/auth/login', credentials),
  logout: () => axiosInstance.post('/auth/logout'),
  me: () => axiosInstance.get('/auth/me'),
};

export default authService;
