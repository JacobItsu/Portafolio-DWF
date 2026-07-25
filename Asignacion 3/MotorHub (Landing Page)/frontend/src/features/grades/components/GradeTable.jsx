import './GradeTable.css';

const MATERIAS_LABELS = {
  desarrollo_web: 'DWP',
  poo: 'POO',
  base_datos: 'BD',
};

export default function GradeTable({ grades, students, onDelete }) {
  if (grades.length === 0) {
    return <p className="empty-message">No hay notas registradas.</p>;
  }

  const getStudentName = (id) => {
    const s = students.find((s) => s.id === id);
    return s ? s.nombre : 'Desconocido';
  };

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Estudiante</th>
            <th>Materia</th>
            <th>Nota</th>
            <th>Periodo</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {grades.map((grade) => (
            <tr key={grade.id}>
              <td><strong>{getStudentName(grade.estudiante_id)}</strong></td>
              <td>{MATERIAS_LABELS[grade.materia] || grade.materia}</td>
              <td className="grade-cell">{grade.nota}</td>
              <td>{grade.periodo}</td>
              <td>
                <span className={`status-pill ${grade.nota >= 10 ? 'approved' : 'failed'}`}>
                  {grade.nota >= 10 ? 'Aprobado' : 'Reprobado'}
                </span>
              </td>
              <td>
                <button className="btn-icon delete" onClick={() => onDelete(grade.id)} title="Eliminar">
                  {'\u2716'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
