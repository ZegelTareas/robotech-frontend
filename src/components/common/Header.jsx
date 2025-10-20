import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  const getRoleBadge = (role) => {
    const roleColors = {
      'ROLE_ADMIN': 'bg-red-100 text-red-800',
      'ROLE_CLUB_OWNER': 'bg-blue-100 text-blue-800',
      'ROLE_JUDGE': 'bg-green-100 text-green-800',
      'ROLE_COMPETITOR': 'bg-purple-100 text-purple-800',
      'ROLE_USER': 'bg-gray-100 text-gray-800'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${roleColors[role] || 'bg-gray-100'}`}>
        {role.replace('ROLE_', '')}
      </span>
    );
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container">
        <div className="flex justify-between items-center" style={{ height: '4rem' }}>
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">RoboTech</h1>
          </div>
          
          <div className="flex items-center gap-4">
            {user && (
              <>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">{user.nombre}</p>
                  <div className="flex gap-1">
                    {user.roles?.map((role, index) => (
                      <div key={index}>{getRoleBadge(role)}</div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="btn btn-secondary"
                >
                  Cerrar Sesión
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;