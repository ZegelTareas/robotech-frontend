import React, { useState, useEffect } from 'react';
import { clubService, solicitudService } from '../services/ClubService';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Clubs = () => {
  const [clubs, setClubs] = useState([]);
  const [myClub, setMyClub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showSolicitudForm, setShowSolicitudForm] = useState(false);
  const [selectedClub, setSelectedClub] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    ciudad: '',
    pais: ''
  });
  const [solicitudData, setSolicitudData] = useState({
    mensaje: ''
  });
  const { user, hasRole } = useAuth();

  useEffect(() => {
    loadClubs();
    if (hasRole('ROLE_CLUB_OWNER')) {
      loadMyClub();
    }
  }, [user]);

  const loadClubs = async () => {
    try {
      const response = await clubService.getAll();
      setClubs(response.data);
    } catch (error) {
      console.error('Error cargando clubs:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMyClub = async () => {
    try {
      const response = await clubService.getMyClub();
      setMyClub(response.data);
    } catch (error) {
      console.error('Error cargando mi club:', error);
    }
  };

  const handleCreateClub = async (e) => {
    e.preventDefault();
    try {
      await clubService.create(formData);
      setShowCreateForm(false);
      setFormData({ nombre: '', descripcion: '', ciudad: '', pais: '' });
      loadClubs();
      loadMyClub();
    } catch (error) {
      console.error('Error creando club:', error);
    }
  };

  const handleSolicitud = async (e) => {
    e.preventDefault();
    try {
      await solicitudService.create({
        clubId: selectedClub.id,
        mensaje: solicitudData.mensaje
      });
      setShowSolicitudForm(false);
      setSelectedClub(null);
      setSolicitudData({ mensaje: '' });
      alert('Solicitud enviada correctamente');
    } catch (error) {
      console.error('Error enviando solicitud:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Clubs de Robótica</h1>
        {hasRole('ROLE_CLUB_OWNER') && !myClub && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn-primary"
          >
            Crear Club
          </button>
        )}
      </div>

      {myClub && (
        <div className="card bg-blue-50 border-blue-200">
          <h2 className="text-xl font-semibold mb-4 text-blue-800">Mi Club</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-lg">{myClub.nombre}</h3>
              <p className="text-gray-700">{myClub.descripcion}</p>
              <p className="text-gray-600">{myClub.ciudad}, {myClub.pais}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">
                Miembros: {myClub.miembros?.length || 0}
              </p>
              <a 
                href="/my-club" 
                className="inline-block mt-2 btn-primary"
              >
                Gestionar Club
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Formulario de creación de club */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Crear Club</h2>
            <form onSubmit={handleCreateClub}>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Nombre del club"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
                <textarea
                  placeholder="Descripción"
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  rows="3"
                  required
                />
                <input
                  type="text"
                  placeholder="Ciudad"
                  value={formData.ciudad}
                  onChange={(e) => setFormData({ ...formData, ciudad: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
                <input
                  type="text"
                  placeholder="País"
                  value={formData.pais}
                  onChange={(e) => setFormData({ ...formData, pais: e.target.value })}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  required
                />
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Crear Club
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Formulario de solicitud */}
      {showSolicitudForm && selectedClub && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">
              Solicitar unirse a {selectedClub.nombre}
            </h2>
            <form onSubmit={handleSolicitud}>
              <textarea
                placeholder="Mensaje para el dueño del club"
                value={solicitudData.mensaje}
                onChange={(e) => setSolicitudData({ mensaje: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4"
                rows="4"
                required
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowSolicitudForm(false);
                    setSelectedClub(null);
                  }}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Enviar Solicitud
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lista de clubs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clubs.map((club) => (
          <div key={club.id} className="card hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-semibold mb-2 text-gray-900">{club.nombre}</h3>
            <p className="text-gray-600 mb-3">{club.descripcion}</p>
            <p className="text-gray-500 text-sm mb-4">
              📍 {club.ciudad}, {club.pais}
            </p>
            
            {user?.estado === 'PENDIENTE' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-3">
                <p className="text-yellow-800 text-sm">
                  ⏳ Esperando aprobación del club
                </p>
              </div>
            )}
            
            {!user?.clubId && user?.estado !== 'PENDIENTE' && user?.estado === 'APROBADO' && (
              <button
                onClick={() => {
                  setSelectedClub(club);
                  setShowSolicitudForm(true);
                }}
                className="w-full btn-primary"
              >
                Solicitar Unirse
              </button>
            )}

            {user?.clubId === club.id && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-green-800 text-sm font-medium">
                  ✅ Eres miembro de este club
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clubs;