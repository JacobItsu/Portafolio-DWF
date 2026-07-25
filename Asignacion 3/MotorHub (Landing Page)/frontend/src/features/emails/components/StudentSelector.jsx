import { useState } from 'react';
import './StudentSelector.css';

export default function StudentSelector({ students, selected, onToggle, onSelectAll }) {
  const [search, setSearch] = useState('');

  const filtered = students.filter(
    (s) =>
      s.nombre.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="student-selector">
      <div className="selector-header">
        <input
          type="text"
          placeholder="Buscar estudiante..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="selector-search"
        />
        <button type="button" className="btn-select-all" onClick={() => onSelectAll(filtered)}>
          {selected.length === filtered.length && filtered.length > 0 ? 'Deseleccionar todo' : 'Seleccionar todo'}
        </button>
      </div>
      <div className="selector-list">
        {filtered.length === 0 && <p className="no-results">No se encontraron estudiantes.</p>}
        {filtered.map((student) => (
          <label key={student.id} className="selector-item">
            <input
              type="checkbox"
              checked={selected.includes(student.id)}
              onChange={() => onToggle(student.id)}
            />
            <div className="selector-info">
              <span className="selector-name">{student.nombre}</span>
              <span className="selector-email">{student.email}</span>
            </div>
          </label>
        ))}
      </div>
      <p className="selector-count">{selected.length} estudiante(s) seleccionado(s)</p>
    </div>
  );
}
