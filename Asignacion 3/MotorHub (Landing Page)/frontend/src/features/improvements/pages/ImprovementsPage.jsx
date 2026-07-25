import { useState, useEffect } from 'react';
import api from '../../../services/api';
import { useApi } from '../../../hooks/useApi';
import Loader from '../../../components/Loader/Loader';
import Alert from '../../../components/Alert/Alert';
import ImprovementForm from '../components/ImprovementForm';
import ImprovementList from '../components/ImprovementList';
import './ImprovementsPage.css';

export default function ImprovementsPage() {
  const [improvements, setImprovements] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ message: '', type: 'error' });
  const { del } = useApi();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [impData, studentsData] = await Promise.all([
        api.get('/improvements'),
        api.get('/students'),
      ]);
      setImprovements(impData);
      setStudents(studentsData);
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (form) => {
    await api.post('/improvements', form);
    setAlert({ message: 'Mejora registrada exitosamente.', type: 'success' });
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Eliminar esta mejora?')) return;
    try {
      await del(`/improvements/${id}`);
      setAlert({ message: 'Mejora eliminada.', type: 'success' });
      loadData();
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    }
  };

  if (loading) return <Loader text="Cargando mejoras..." />;

  return (
    <div className="improvements-page">
      <h1 className="page-title">Mejoras</h1>
      <p className="page-subtitle">Aspectos que cada estudiante debe mejorar por materia</p>

      <Alert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'error' })} />

      <div className="card">
        <h2 className="card-title">Registrar Mejora</h2>
        <ImprovementForm students={students} onSubmit={handleCreate} />
      </div>

      <div className="card">
        <h2 className="card-title">Mejoras Registradas</h2>
        <ImprovementList improvements={improvements} students={students} onDelete={handleDelete} />
      </div>
    </div>
  );
}
