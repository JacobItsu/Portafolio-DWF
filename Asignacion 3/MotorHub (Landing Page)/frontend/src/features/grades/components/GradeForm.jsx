import { useState } from 'react';
import './GradeForm.css';

const MATERIAS = [
  { value: 'desarrollo_web', label: 'Desarrollo Web Frontend' },
  { value: 'poo', label: 'Programacion OOP' },
  { value: 'base_datos', label: 'Base de Datos' },
];

export default function GradeForm({ students, onSubmit }) {
  const [form, setForm] = useState({
    estudiante_id: '',
    materia: 'desarrollo_web',
    nota: '',
    periodo: '2026-1',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit({ ...form, nota: parseFloat(form.nota) });
      setForm({ estudiante_id: '', materia: 'desarrollo_web', nota: '', periodo: '2026-1' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="grade-form" onSubmit={handleSubmit}>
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
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nota">Nota (0 - 20)</label>
          <input
            type="number"
            id="nota"
            min="0"
            max="20"
            step="0.1"
            placeholder="0.0 - 20.0"
            value={form.nota}
            onChange={(e) => setForm({ ...form, nota: e.target.value })}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="periodo">Periodo</label>
          <input
            type="text"
            id="periodo"
            placeholder="Ej. 2026-1"
            value={form.periodo}
            onChange={(e) => setForm({ ...form, periodo: e.target.value })}
          />
        </div>
      </div>
      <button type="submit" className="btn-primary" disabled={loading}>
        {loading ? 'Guardando...' : 'Registrar Nota'}
      </button>
    </form>
  );
}
