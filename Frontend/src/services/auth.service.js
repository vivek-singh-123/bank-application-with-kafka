import api from './api'

const register = (username, email, password, roles) =>
    api.post('/api/auth/signup', { username, email, password, role: roles });

const login = ({ username, password, responseTime, typingSpeed, mouseMovement }) =>
  api.post('/api/auth/signin',
    { username, password },
    {
      headers: {
        'X-Response-Time': responseTime,
        'X-Typing-Speed': typingSpeed,
        'X-Mouse-Movement': mouseMovement
      }
    }
  ).then(res => {
    if (res.data.token) {
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify({
        id: res.data.id,
        username: res.data.username,
        email: res.data.email,
        roles: res.data.roles
      }));
    }
    return res.data;
  });


const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('user'));
  };

  export default {
    register,
    login,
    logout,
    getCurrentUser
  };