import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import { useApi } from '../../../hooks/useApi';
import Loader from '../../../components/Loader/Loader';
import Alert from '../../../components/Alert/Alert';
import Modal from '../../../components/Modal/Modal';
import StudentForm from '../components/StudentForm';
import StudentTable from '../components/StudentTable';
import './StudentsPage.css';

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ message: '', type: 'error' });
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState('');
  const { del } = useApi();
  const navigate = useNavigate();

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      const data = await api.get('/students');
      setStudents(data);
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (form) => {
    await api.post('/students', form);
    setAlert({ message: 'Estudiante creado exitosamente.', type: 'success' });
    setShowModal(false);
    loadStudents();
  };

  const handleUpdate = async (form) => {
    await api.put(`/students/${editingStudent.id}`, form);
    setAlert({ message: 'Estudiante actualizado.', type: 'success' });
    setShowModal(false);
    setEditingStudent(null);
    loadStudents();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Estas seguro de eliminar este estudiante?')) return;
    try {
      await del(`/students/${id}`);
      setAlert({ message: 'Estudiante eliminado.', type: 'success' });
      loadStudents();
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    }
  };

  const filtered = students.filter(
    (s) =>
      s.nombre.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader text="Cargando estudiantes..." />;

  return (
    <div className="students-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Estudiantes</h1>
          <p className="page-subtitle">Gestion de registros de estudiantes</p>
        </div>
        <button className="btn-add" onClick={() => { setEditingStudent(null); setShowModal(true); }}>
          + Nuevo Estudiante
        </button>
      </div>

      <Alert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'error' })} />

      <div className="search-bar">
        <input
          type="text"
          placeholder="Buscar por nombre o correo..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="card">
        <StudentTable
          students={filtered}
          onEdit={(s) => { setEditingStudent(s); setShowModal(true); }}
          onDelete={handleDelete}
          onView={(s) => navigate(`/estudiantes/${s.id}`)}
        />
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => { setShowModal(false); setEditingStudent(null); }}
        title={editingStudent ? 'Editar Estudiante' : 'Nuevo Estudiante'}
      >
        <StudentForm
          onSubmit={editingStudent ? handleUpdate : handleCreate}
          initialData={editingStudent}
        />
      </Modal>
    </div>
  );
}
