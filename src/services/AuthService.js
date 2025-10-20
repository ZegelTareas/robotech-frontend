import api from './api';

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (userData, fotoPerfil) => {
    const formData = new FormData();
    formData.append('userData', JSON.stringify(userData));
    if (fotoPerfil) {
      formData.append('fotoPerfil', fotoPerfil);
    }

    const response = await api.post('/auth/register', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  }
};