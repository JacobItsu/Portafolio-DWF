import { useState } from 'react';
import './StudentForm.css';

export default function StudentForm({ onSubmit, initialData = null }) {
  const [form, setForm] = useState(
    initialData || { nombre: '', email: '' }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
      if (!initialData) setForm({ nombre: '', email: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="nombre">Nombre Completo</label>
        <input
          type="text"
          id="nombre"
          placeholder="Ej. Ana Garcia"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Correo Institucional</label>
        <input
          type="email"
          id="email"
          placeholder="nombre.apellido.itsu@gmail.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
      </div>
      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Guardando...' : initialData ? 'Actualizar' : 'Agregar Estudiante'}
      </button>
    </form>
  );
}
