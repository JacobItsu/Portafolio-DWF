import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import Loader from '../../../components/Loader/Loader';
import './DashboardPage.css';

export default function DashboardPage() {
  const [stats, setStats] = useState({ estudiantes: 0, notas: 0, actividades: 0, mejoras: 0 });
  const [recentGrades, setRecentGrades] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [estudiantes, notas, actividades, mejoras] = await Promise.all([
        api.get('/students'),
        api.get('/grades'),
        api.get('/activities'),
        api.get('/improvements'),
      ]);

      setStats({
        estudiantes: estudiantes.length,
        notas: notas.length,
        actividades: actividades.length,
        mejoras: mejoras.length,
      });

      setRecentGrades(notas.slice(0, 5));
    } catch (err) {
      console.error('Error cargando dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader text="Cargando dashboard..." />;

  const materiasLabels = {
    desarrollo_web: 'Desarrollo Web Frontend',
    poo: 'Programacion OOP',
    base_datos: 'Base de Datos',
  };

  return (
    <div className="dashboard-page">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Resumen general del sistema de calificaciones</p>

      <div className="stats-grid">
        <div className="stat-card" onClick={() => navigate('/estudiantes')}>
          <div className="stat-icon students-icon">{'\u263A'}</div>
          <div className="stat-info">
            <h3>{stats.estudiantes}</h3>
            <p>Estudiantes</p>
          </div>
        </div>
        <div className="stat-card" onClick={() => navigate('/notas')}>
          <div className="stat-icon grades-icon">{'\u270E'}</div>
          <div className="stat-info">
            <h3>{stats.notas}</h3>
            <p>Notas Registradas</p>
          </div>
        </div>
        <div className="stat-card" onClick={() => navigate('/actividades')}>
          <div className="stat-icon activities-icon">{'\u2611'}</div>
          <div className="stat-info">
            <h3>{stats.actividades}</h3>
            <p>Actividades</p>
          </div>
        </div>
        <div className="stat-card" onClick={() => navigate('/mejoras')}>
          <div className="stat-icon improvements-icon">{'\u2B50'}</div>
          <div className="stat-info">
            <h3>{stats.mejoras}</h3>
            <p>Mejoras</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>Notas Recientes</h2>
        {recentGrades.length === 0 ? (
          <p className="empty-message">No hay notas registradas aun.</p>
        ) : (
          <div className="recent-list">
            {recentGrades.map((grade) => (
              <div key={grade.id} className="recent-item">
                <span className={`grade-badge ${grade.nota >= 10 ? 'approved' : 'failed'}`}>
                  {grade.nota}
                </span>
                <span className="grade-subject">{materiasLabels[grade.materia] || grade.materia}</span>
                <span className="grade-period">{grade.periodo}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
