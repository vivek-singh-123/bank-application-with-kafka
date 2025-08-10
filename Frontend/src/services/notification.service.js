import api from './api';

const getNotifications = () =>
  api.get('/api/notifications');

const markAsRead = (id) =>
  api.put(`/api/notifications/${id}/read`);

export default {
  getNotifications,
  markAsRead,
};
