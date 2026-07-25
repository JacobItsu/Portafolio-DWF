import { useState } from 'react';
import './EmailForm.css';

export default function EmailForm({ selectedStudents, students, onSend, loading }) {
  const selectedData = students.filter((s) => selectedStudents.includes(s.id));

  return (
    <div className="email-form">
      <div className="email-preview">
        <h3>Vista Previa del Reporte</h3>
        <p className="preview-info">
          Se enviara un correo con las calificaciones y mejoras a los siguientes estudiantes:
        </p>
        {selectedData.length === 0 ? (
          <p className="no-selection">Selecciona al menos un estudiante.</p>
        ) : (
          <div className="preview-list">
            {selectedData.map((s) => (
              <div key={s.id} className="preview-item">
                <span className="preview-name">{s.nombre}</span>
                <span className="preview-email">{s.email}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <button
        className="btn-send"
        disabled={selectedStudents.length === 0 || loading}
        onClick={onSend}
      >
        {loading ? 'Enviando...' : `Enviar Reporte a ${selectedStudents.length} estudiante(s)`}
      </button>
    </div>
  );
}
