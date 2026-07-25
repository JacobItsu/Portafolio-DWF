import './ActivityList.css';

const MATERIAS_LABELS = {
  desarrollo_web: 'Desarrollo Web Frontend',
  poo: 'Programacion OOP',
  base_datos: 'Base de Datos',
};

export default function ActivityList({ activities, onDelete }) {
  if (activities.length === 0) {
    return <p className="empty-message">No hay actividades registradas.</p>;
  }

  return (
    <div className="activity-list">
      {activities.map((activity) => (
        <div key={activity.id} className="activity-card">
          <div className="activity-top">
            <span className="activity-materia">{MATERIAS_LABELS[activity.materia] || activity.materia}</span>
            <span className="activity-date">{activity.fecha}</span>
          </div>
          <h3 className="activity-name">{activity.nombre}</h3>
          {activity.descripcion && <p className="activity-desc">{activity.descripcion}</p>}
          <button className="btn-delete-sm" onClick={() => onDelete(activity.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  );
}
