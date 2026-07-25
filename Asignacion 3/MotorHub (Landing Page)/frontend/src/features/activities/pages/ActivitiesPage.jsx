import { useState, useEffect } from 'react';
import api from '../../../services/api';
import { useApi } from '../../../hooks/useApi';
import Loader from '../../../components/Loader/Loader';
import Alert from '../../../components/Alert/Alert';
import ActivityForm from '../components/ActivityForm';
import ActivityList from '../components/ActivityList';
import './ActivitiesPage.css';

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ message: '', type: 'error' });
  const [filterMateria, setFilterMateria] = useState('');
  const { del } = useApi();

  useEffect(() => {
    loadActivities();
  }, []);

  const loadActivities = async () => {
    try {
      const data = await api.get('/activities');
      setActivities(data);
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (form) => {
    await api.post('/activities', form);
    setAlert({ message: 'Actividad creada exitosamente.', type: 'success' });
    loadActivities();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Eliminar esta actividad?')) return;
    try {
      await del(`/activities/${id}`);
      setAlert({ message: 'Actividad eliminada.', type: 'success' });
      loadActivities();
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    }
  };

  const filtered = filterMateria
    ? activities.filter((a) => a.materia === filterMateria)
    : activities;

  if (loading) return <Loader text="Cargando actividades..." />;

  return (
    <div className="activities-page">
      <h1 className="page-title">Actividades</h1>
      <p className="page-subtitle">Registro de actividades evaluadas por materia</p>

      <Alert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'error' })} />

      <div className="card">
        <h2 className="card-title">Nueva Actividad</h2>
        <ActivityForm onSubmit={handleCreate} />
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Actividades Registradas</h2>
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
        <ActivityList activities={filtered} onDelete={handleDelete} />
      </div>
    </div>
  );
}
