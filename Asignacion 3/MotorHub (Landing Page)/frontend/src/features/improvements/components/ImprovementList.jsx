import './ImprovementList.css';

const MATERIAS_LABELS = {
  desarrollo_web: 'DWP',
  poo: 'POO',
  base_datos: 'BD',
};

export default function ImprovementList({ improvements, students, onDelete }) {
  if (improvements.length === 0) {
    return <p className="empty-message">No hay mejoras registradas.</p>;
  }

  const getStudentName = (id) => {
    const s = students.find((s) => s.id === id);
    return s ? s.nombre : 'Desconocido';
  };

  return (
    <div className="improvement-list">
      {improvements.map((imp) => (
        <div key={imp.id} className="improvement-card">
          <div className="imp-top">
            <span className="imp-student">{getStudentName(imp.estudiante_id)}</span>
            <span className="imp-materia">{MATERIAS_LABELS[imp.materia] || imp.materia}</span>
          </div>
          <h4 className="imp-aspect">{imp.aspecto}</h4>
          {imp.descripcion && <p className="imp-desc">{imp.descripcion}</p>}
          <button className="btn-delete-sm" onClick={() => onDelete(imp.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}
