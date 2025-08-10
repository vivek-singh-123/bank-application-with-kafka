import api from './api';

const getProfile = () =>
  api.get('/api/user/profile');

const getAdminBoard = () =>
  api.get('/api/admin/dashboard');

export default {
  getProfile,
  getAdminBoard
};
