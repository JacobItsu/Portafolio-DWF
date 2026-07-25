import { useState, useEffect } from 'react';
import api from '../../../services/api';
import { useApi } from '../../../hooks/useApi';
import Loader from '../../../components/Loader/Loader';
import Alert from '../../../components/Alert/Alert';
import GradeForm from '../components/GradeForm';
import GradeTable from '../components/GradeTable';
import './GradesPage.css';

export default function GradesPage() {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ message: '', type: 'error' });
  const [filterMateria, setFilterMateria] = useState('');
  const { del } = useApi();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [gradesData, studentsData] = await Promise.all([
        api.get('/grades'),
        api.get('/students'),
      ]);
      setGrades(gradesData);
      setStudents(studentsData);
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (form) => {
    await api.post('/grades', form);
    setAlert({ message: 'Nota registrada exitosamente.', type: 'success' });
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Eliminar esta nota?')) return;
    try {
      await del(`/grades/${id}`);
      setAlert({ message: 'Nota eliminada.', type: 'success' });
      loadData();
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    }
  };

  const filtered = filterMateria
    ? grades.filter((g) => g.materia === filterMateria)
    : grades;

  if (loading) return <Loader text="Cargando notas..." />;

  return (
    <div className="grades-page">
      <h1 className="page-title">Notas</h1>
      <p className="page-subtitle">Registro y gestion de calificaciones</p>

      <Alert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'error' })} />

      <div className="card">
        <h2 className="card-title">Registrar Nueva Nota</h2>
        <GradeForm students={students} onSubmit={handleCreate} />
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Notas Registradas</h2>
          <select
            className="filter-select"
            value={filterMateria}
            onChange={(e) => setFilterMateria(e.target.value)}
          >
            <option value="">Todas las materias</option>
            <option value="desarrollo_web">Desarrollo Web Frontend</option>
            <option value="poo">Programacion OOP</option>
            <option value="base_datos">Base de Datos</option>
          </select>
        </div>
        <GradeTable grades={filtered} students={students} onDelete={handleDelete} />
      </div>
    </div>
  );
}
