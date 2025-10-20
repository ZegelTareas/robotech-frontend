import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { hasRole, user } = useAuth();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '🏠', roles: ['*'] },
    { path: '/clubs', label: 'Clubs', icon: '🏢', roles: ['*'] },
    { path: '/tournaments', label: 'Torneos', icon: '🏆', roles: ['*'] },
    { path: '/competitions', label: 'Competencias', icon: '⚔️', roles: ['ROLE_JUDGE', 'ROLE_COMPETITOR'] },
    { path: '/my-club', label: 'Mi Club', icon: '👑', roles: ['ROLE_CLUB_OWNER'] },
    { path: '/profile', label: 'Mi Perfil', icon: '👤', roles: ['*'] },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const canShowItem = (roles) => {
    if (roles.includes('*')) return true;
    return roles.some(role => hasRole(role));
  };

  return (
    <div className="bg-gray-800 text-white" style={{ width: '16rem', minHeight: 'calc(100vh - 4rem)' }}>
      <nav className="pt-8">
        <div style={{ padding: '0 1rem' }}>
          <div className="flex flex-col gap-2">
            {menuItems.map((item) => 
              canShowItem(item.roles) && (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 rounded-lg transition-colors ${
                    isActive(item.path) ? 'bg-gray-900 text-white' : ''
                  }`}
                >
                  <span className="mr-3 text-lg">{item.icon}</span>
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;