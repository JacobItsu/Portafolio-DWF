import './StudentTable.css';

export default function StudentTable({ students, onEdit, onDelete, onView }) {
  if (students.length === 0) {
    return <p className="empty-message">No hay estudiantes registrados.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="data-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Fecha Registro</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td><strong>{student.nombre}</strong></td>
              <td>{student.email}</td>
              <td>{student.created_at ? new Date(student.created_at).toLocaleDateString() : '-'}</td>
              <td>
                <div className="action-buttons">
                  <button className="btn-icon view" onClick={() => onView(student)} title="Ver detalle">
                    {'\u25CE'}
                  </button>
                  <button className="btn-icon edit" onClick={() => onEdit(student)} title="Editar">
                    {'\u270E'}
                  </button>
                  <button className="btn-icon delete" onClick={() => onDelete(student.id)} title="Eliminar">
                    {'\u2716'}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
