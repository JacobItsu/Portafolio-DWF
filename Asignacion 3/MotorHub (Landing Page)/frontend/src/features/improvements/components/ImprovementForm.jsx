import { useState } from 'react';
import './ImprovementForm.css';

const MATERIAS = [
  { value: 'desarrollo_web', label: 'Desarrollo Web Frontend' },
  { value: 'poo', label: 'Programacion OOP' },
  { value: 'base_datos', label: 'Base de Datos' },
];

export default function ImprovementForm({ students, onSubmit }) {
  const [form, setForm] = useState({
    estudiante_id: '',
    materia: 'desarrollo_web',
    aspecto: '',
    descripcion: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
      setForm({ estudiante_id: '', materia: 'desarrollo_web', aspecto: '', descripcion: '' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="improvement-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="estudiante_id">Estudiante</label>
          <select
            id="estudiante_id"
            value={form.estudiante_id}
            onChange={(e) => setForm({ ...form, estudiante_id: e.target.value })}
            required
          >
            <option value="">Seleccionar estudiante</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>{s.nombre}</option>
            ))}
          </select>
        </div>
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
      </div>
      <div className="form-group">
        <label htmlFor="aspecto">Aspecto a Mejorar</label>
        <input
          type="text"
          id="aspecto"
          placeholder="Ej. Manejo de estado, Alcance de metodos..."
          value={form.aspecto}
          onChange={(e) => setForm({ ...form, aspecto: e.target.value })}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="descripcion">Descripcion / Recomendacion</label>
        <textarea
          id="descripcion"
          placeholder="Describe que debe mejorar el estudiante y como puede lograrlo..."
          value={form.descripcion}
          onChange={(e) => setForm({ ...form, descripcion: e.target.value })}
          rows={4}
        />
      </div>
      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Guardando...' : 'Registrar Mejora'}
      </button>
    </form>
  );
}
