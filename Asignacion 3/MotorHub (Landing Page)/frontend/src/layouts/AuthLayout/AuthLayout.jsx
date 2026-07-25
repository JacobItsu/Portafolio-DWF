import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="auth-left">
        <div className="auth-brand">
          <div className="auth-logo">
            <span>ITSU</span>
          </div>
          <h1>ITSU</h1>
          <p className="auth-subtitle">Instituto Tecnologico Sitio Uno</p>
          <p className="auth-description">Sistema de Registro de Calificaciones</p>
        </div>
      </div>
      <div className="auth-right">
        <Outlet />
      </div>
    </div>
  );
}
