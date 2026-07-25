import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import './LoginForm.css';

export default function LoginForm({ onSwitchToRegister, onError }) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
    } catch (err) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Iniciar Sesion</h2>
      <p className="form-subtitle">Ingresa con tu cuenta institucional</p>

      <div className="form-group">
        <label htmlFor="email">Correo Electronico</label>
        <input
          type="email"
          id="email"
          placeholder="nombre.apellido.itsu@gmail.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="password">Contrasena</label>
        <input
          type="password"
          id="password"
          placeholder="Tu contrasena"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Ingresando...' : 'Iniciar Sesion'}
      </button>

      <p className="switch-text">
        No tienes cuenta?{' '}
        <button type="button" className="switch-link" onClick={onSwitchToRegister}>
          Registrate aqui
        </button>
      </p>
    </form>
  );
}
