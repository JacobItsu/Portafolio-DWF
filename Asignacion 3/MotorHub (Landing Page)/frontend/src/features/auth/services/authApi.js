import api from '../../../services/api';

const authApi = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (nombre, email, password) => api.post('/auth/register', { nombre, email, password }),
  getProfile: () => api.get('/auth/profile'),
};

export default authApi;
