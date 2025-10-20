import api from './api';

export const tournamentService = {
  getAll: () => api.get('/torneos'),
  getActivos: () => api.get('/torneos/activos'),
  create: (torneoData) => api.post('/torneos', torneoData),
  unirse: (torneoId, competenciaId, robotData) => 
    api.post(`/torneos/${torneoId}/competencias/${competenciaId}/unirse`, robotData),
};

export const competenciaService = {
  getByTorneo: (torneoId) => api.get(`/competencias/torneo/${torneoId}`),
  generarEnfrentamientos: (competenciaId, sistema) => 
    api.post(`/competencias/${competenciaId}/enfrentamientos/generar`, { sistema }),
  getEnfrentamientos: (competenciaId) => api.get(`/competencias/${competenciaId}/enfrentamientos`),
  registrarResultado: (enfrentamientoId, resultado) => 
    api.put(`/competencias/enfrentamientos/${enfrentamientoId}/resultado`, resultado),
  getRanking: (competenciaId) => api.get(`/competencias/${competenciaId}/ranking`),
};