import { useState } from 'react';
import './ActivityForm.css';

const MATERIAS = [
  { value: 'desarrollo_web', label: 'Desarrollo Web Frontend' },
  { value: 'poo', label: 'Programacion OOP' },
  { value: 'base_datos', label: 'Base de Datos' },
];

export default function ActivityForm({ onSubmit }) {
  const [form, setForm] = useState({
    nombre: '',
    descripcion: '',
    materia: 'desarrollo_web',
    fecha: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
      setForm({ nombre: '', descripcion: '', materia: 'desarrollo_web', fecha: new Date().toISOString().split('T')[0] });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="activity-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="nombre">Nombre de la Actividad</label>
        <input
          type="text"
          id="nombre"
          placeholder="Ej. Parcial 1 - Frontend"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="descripcion">Descripcion</label>
        <textarea
          id="descripcion"
          placeholder="Descripcion de la actividad..."
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
          rows={3}
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="materia">Materia</label>
          <select
            id="materia"
            value={form.materia}
            onChange={(e) => setForm({ ...form, materia: e.target.value })}
          >
            {MATERIAS.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="fecha">Fecha</label>
          <input
            type="date"
            id="fecha"
            value={form.fecha}
            onChange={(e) => setForm({ ...form, fecha: e.target.value })}
          />
        </div>
      </div>
      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Creando...' : 'Crear Actividad'}
      </button>
    </form>
  );
}
