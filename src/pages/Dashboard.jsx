import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();

  const getRoleDisplay = (role) => {
    const roleInfo = {
      'ROLE_ADMIN': { color: 'red', description: 'Administrador del sistema' },
      'ROLE_CLUB_OWNER': { color: 'blue', description: 'Dueño de club' },
      'ROLE_JUDGE': { color: 'green', description: 'Juez de competencias' },
      'ROLE_COMPETITOR': { color: 'purple', description: 'Competidor' },
      'ROLE_USER': { color: 'gray', description: 'Usuario básico' }
    };

    const info = roleInfo[role] || { color: 'gray', description: 'Usuario' };
    
    return (
      <div className={`bg-${info.color}-100 text-${info.color}-800 px-3 py-2 rounded-lg`}>
        <div className="font-semibold">{role.replace('ROLE_', '')}</div>
        <div className="text-sm">{info.description}</div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          ¡Bienvenido, {user?.nombre}!
        </h1>
        <p className="text-gray-600 mb-4">
          Sistema de gestión de torneos de robótica RoboTech
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {user?.roles?.map((role, index) => (
            <div key={index}>
              {getRoleDisplay(role)}
            </div>
          ))}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">Estado de tu cuenta:</h3>
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            user?.estado === 'APROBADO' 
              ? 'bg-green-100 text-green-800' 
              : user?.estado === 'PENDIENTE'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {user?.estado || 'PENDIENTE'}
          </div>
          {user?.estado !== 'APROBADO' && (
            <p className="text-blue-700 text-sm mt-2">
              {user?.estado === 'PENDIENTE' 
                ? 'Tu cuenta está pendiente de aprobación por el dueño del club.'
                : 'Tu cuenta ha sido rechazada. Contacta al administrador.'
              }
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Tarjetas de acciones rápidas */}
        <div className="card">
          <h3 className="text-lg font-semibold mb-3">Explorar Clubs</h3>
          <p className="text-gray-600 mb-4">Descubre y únete a clubs de robótica</p>
          <a href="/clubs" className="btn-primary inline-block">
            Ver Clubs
          </a>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-3">Ver Torneos</h3>
          <p className="text-gray-600 mb-4">Participa en competencias emocionantes</p>
          <a href="/tournaments" className="btn-primary inline-block">
            Ver Torneos
          </a>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-3">Mi Perfil</h3>
          <p className="text-gray-600 mb-4">Gestiona tu información personal</p>
          <a href="/profile" className="btn-primary inline-block">
            Ver Perfil
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;