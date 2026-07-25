import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const menuItems = [
  { path: '/', icon: '\u2302', label: 'Dashboard' },
  { path: '/estudiantes', icon: '\u263A', label: 'Estudiantes' },
  { path: '/notas', icon: '\u270E', label: 'Notas' },
  { path: '/actividades', icon: '\u2611', label: 'Actividades' },
  { path: '/mejoras', icon: '\u2B50', label: 'Mejoras' },
  { path: '/enviar-reportes', icon: '\u2709', label: 'Enviar Reportes' },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span>ITSU</span>
        </div>
        {!collapsed && (
          <div className="sidebar-brand">
            <h2>ITSU</h2>
            <p>Gestor de Calificaciones</p>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            title={collapsed ? item.label : undefined}
          >
            <span className="sidebar-icon">{item.icon}</span>
            {!collapsed && <span className="sidebar-label">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        {!collapsed && user && (
          <div className="sidebar-user">
            <div className="user-avatar">{user.nombre?.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <p className="user-name">{user.nombre}</p>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
        )}

        <button className="sidebar-toggle" onClick={onToggle} title={collapsed ? 'Expandir' : 'Colapsar'}>
          {collapsed ? '\u25B6' : '\u25C0'}
        </button>

        <button className="sidebar-logout" onClick={handleLogout} title="Cerrar sesion">
          <span className="sidebar-icon">{'\u2190'}</span>
          {!collapsed && <span className="sidebar-label">Cerrar Sesion</span>}
        </button>
      </div>
    </aside>
  );
}
