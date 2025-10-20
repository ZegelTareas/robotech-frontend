import api from './api';

export const clubService = {
  getAll: () => api.get('/clubs'),
  getMyClub: () => api.get('/clubs/my-club'),
  create: (clubData) => api.post('/clubs', clubData),
};

export const solicitudService = {
  getMySolicitudes: () => api.get('/solicitudes/mis-solicitudes'),
  getClubSolicitudes: () => api.get('/solicitudes/mi-club'),
  create: (solicitudData) => api.post('/solicitudes', solicitudData),
  aprobar: (id) => api.put(`/solicitudes/${id}/aprobar`),
  rechazar: (id) => api.put(`/solicitudes/${id}/rechazar`),
};