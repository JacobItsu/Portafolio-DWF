import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import './RegisterForm.css';

export default function RegisterForm({ onSwitchToLogin, onError }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ nombre: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      onError('Las contrasenas no coinciden.');
      return;
    }

    if (form.password.length < 6) {
      onError('La contrasena debe tener al menos 6 caracteres.');
      return;
    }

    setLoading(true);
    try {
      await register(form.nombre, form.email, form.password);
    } catch (err) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <h2>Crear Cuenta</h2>
      <p className="form-subtitle">Registra tu cuenta de profesor</p>

      <div className="form-group">
        <label htmlFor="nombre">Nombre Completo</label>
        <input
          type="text"
          id="nombre"
          placeholder="Tu nombre completo"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
      </div>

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

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="password">Contrasena</label>
          <input
            type="password"
            id="password"
            placeholder="Minimo 6 caracteres"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirmar</label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="Repite tu contrasena"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            required
          />
        </div>
      </div>

      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Registrando...' : 'Crear Cuenta'}
      </button>

      <p className="switch-text">
        Ya tienes cuenta?{' '}
        <button type="button" className="switch-link" onClick={onSwitchToLogin}>
          Inicia sesion
        </button>
      </p>
    </form>
  );
}
