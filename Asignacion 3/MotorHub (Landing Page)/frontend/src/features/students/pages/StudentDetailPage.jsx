import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import Loader from '../../../components/Loader/Loader';
import './StudentDetailPage.css';

export default function StudentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [summary, setSummary] = useState({ notas: {}, promedio: 0 });
  const [mejoras, setMejoras] = useState([]);
  const [loading, setLoading] = useState(true);

  const materiasLabels = {
    desarrollo_web: 'Desarrollo Web Frontend',
    poo: 'Programacion OOP',
    base_datos: 'Base de Datos',
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const [studentData, summaryData, mejorasData] = await Promise.all([
        api.get(`/students/${id}`),
        api.get(`/grades/student/${id}`),
        api.get(`/improvements?estudiante_id=${id}`),
      ]);
      setStudent(studentData);
      setSummary(summaryData);
      setMejoras(mejorasData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader text="Cargando detalle..." />;
  if (!student) return <p>Estudiante no encontrado.</p>;

  return (
    <div className="student-detail-page">
      <button className="btn-back" onClick={() => navigate('/estudiantes')}>
        {'\u2190'} Volver
      </button>

      <div className="detail-header">
        <div className="student-avatar">{student.nombre.charAt(0).toUpperCase()}</div>
        <div>
          <h1 className="page-title">{student.nombre}</h1>
          <p className="page-subtitle">{student.email}</p>
        </div>
      </div>

      <div className="summary-card">
        <h2>Promedio General</h2>
        <div className={`promedio ${summary.promedio >= 10 ? 'approved' : 'failed'}`}>
          {summary.promedio}
        </div>
        <span className={`status-badge ${summary.promedio >= 10 ? 'approved' : 'failed'}`}>
          {summary.promedio >= 10 ? 'Aprobado' : 'Reprobado'}
        </span>
      </div>

      <div className="detail-section">
        <h2>Notas por Materia</h2>
        <div className="grades-grid">
          {Object.entries(materiasLabels).map(([key, label]) => (
            <div key={key} className="grade-card">
              <p className="grade-subject-name">{label}</p>
              <p className={`grade-value ${summary.notas[key] >= 10 ? 'approved' : 'failed'}`}>
                {summary.notas[key] !== undefined ? summary.notas[key] : '-'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {mejoras.length > 0 && (
        <div className="detail-section">
          <h2>Aspectos a Mejorar</h2>
          <div className="improvements-list">
            {mejoras.map((m) => (
              <div key={m.id} className="improvement-item">
                <div className="improvement-header">
                  <span className="improvement-subject">{materiasLabels[m.materia] || m.materia}</span>
                  <span className="improvement-aspect">{m.aspecto}</span>
                </div>
                <p className="improvement-desc">{m.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
