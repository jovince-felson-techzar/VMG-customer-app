import axiosInstance from '../api/axiosInstance';

const notificationService = {
  registerDevice: (token, platform) =>
    axiosInstance.post('/devices', { token, platform }),
  unregisterDevice: token =>
    axiosInstance.delete('/devices', { data: { token } }),
};

export default notificationService;
