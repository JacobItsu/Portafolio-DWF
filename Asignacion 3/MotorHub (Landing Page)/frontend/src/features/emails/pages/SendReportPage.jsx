import { useState, useEffect } from 'react';
import api from '../../../services/api';
import Loader from '../../../components/Loader/Loader';
import Alert from '../../../components/Alert/Alert';
import StudentSelector from '../components/StudentSelector';
import EmailForm from '../components/EmailForm';
import './SendReportPage.css';

export default function SendReportPage() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [alert, setAlert] = useState({ message: '', type: 'error' });
  const [results, setResults] = useState(null);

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

  const toggleStudent = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const selectAll = (filtered) => {
    const allIds = filtered.map((s) => s.id);
    if (selected.length === allIds.length) {
      setSelected([]);
    } else {
      setSelected(allIds);
    }
  };

  const handleSend = async () => {
    if (selected.length === 0) return;

    setSending(true);
    try {
      if (selected.length === 1) {
        const data = await api.post('/emails/send-report', { estudiante_id: selected[0] });
        setAlert({ message: data.mensaje, type: 'success' });
      } else {
        const data = await api.post('/emails/send-bulk', { estudiante_ids: selected });
        setResults(data.results);
        setAlert({ message: 'Proceso de envio completado.', type: 'success' });
      }
      setSelected([]);
    } catch (err) {
      setAlert({ message: err.message, type: 'error' });
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Loader text="Cargando estudiantes..." />;

  return (
    <div className="send-report-page">
      <h1 className="page-title">Enviar Reportes</h1>
      <p className="page-subtitle">Envia calificaciones y mejoras por correo a los estudiantes</p>

      <Alert message={alert.message} type={alert.type} onClose={() => setAlert({ message: '', type: 'error' })} />

      <div className="report-grid">
        <div className="card">
          <h2 className="card-title">Seleccionar Estudiantes</h2>
          <StudentSelector
            students={students}
            selected={selected}
            onToggle={toggleStudent}
            onSelectAll={selectAll}
          />
        </div>

        <div className="card">
          <h2 className="card-title">Enviar Correo</h2>
          <EmailForm
            selectedStudents={selected}
            students={students}
            onSend={handleSend}
            loading={sending}
          />
        </div>
      </div>

      {results && (
        <div className="card results-card">
          <h2 className="card-title">Resultados del Envio</h2>
          <div className="results-list">
            {results.map((r, i) => (
              <div key={i} className={`result-item ${r.status === 'enviado' ? 'success' : 'error'}`}>
                <span className="result-status">{r.status === 'enviado' ? '\u2714' : '\u2716'}</span>
                <span className="result-email">{r.email || r.id}</span>
                <span className="result-msg">{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
