const { db } = require('../config/firebase');
const { Estudiante } = require('../models');

const COLLECTION = 'notas';

const gradeController = {
  async getAll(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { materia, periodo, estudiante_id } = req.query;
      let query = db.collection(COLLECTION);

      if (materia) query = query.where('materia', '==', materia);
      if (periodo) query = query.where('periodo', '==', periodo);
      if (estudiante_id) query = query.where('estudiante_id', '==', estudiante_id);

      const snapshot = await query.orderBy('created_at', 'desc').get();
      const notas = [];

      snapshot.forEach((doc) => {
        notas.push({ id: doc.id, ...doc.data() });
      });

      return res.json(notas);
    } catch (error) {
      console.error('Error al obtener notas:', error);
      return res.status(500).json({ error: 'Error al obtener datos.' });
    }
  },

  async create(req, res) {
    try {
      const { estudiante_id, materia, nota, periodo } = req.body;

      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      if (!['desarrollo_web', 'poo', 'base_datos'].includes(materia)) {
        return res.status(400).json({ error: 'Materia no valida.' });
      }

      Estudiante.validarNota(nota);

      const docRef = await db.collection(COLLECTION).add({
        estudiante_id,
        materia,
        nota: parseFloat(nota),
        periodo: periodo || '2026-1',
        profesor_id: req.user.id,
        created_at: new Date().toISOString(),
      });

      return res.status(201).json({
        mensaje: 'Nota registrada exitosamente.',
        id: docRef.id,
      });
    } catch (error) {
      console.error('Error al crear nota:', error);
      return res.status(400).json({ error: error.message });
    }
  },

  async update(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { nota } = req.body;
      if (nota !== undefined) Estudiante.validarNota(nota);

      await db.collection(COLLECTION).doc(req.params.id).update({
        nota: parseFloat(nota),
      });

      return res.json({ mensaje: 'Nota actualizada.' });
    } catch (error) {
      console.error('Error al actualizar nota:', error);
      return res.status(400).json({ error: error.message });
    }
  },

  async delete(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      await db.collection(COLLECTION).doc(req.params.id).delete();

      return res.json({ mensaje: 'Nota eliminada.' });
    } catch (error) {
      console.error('Error al eliminar nota:', error);
      return res.status(500).json({ error: 'Error al eliminar.' });
    }
  },

  async getStudentSummary(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { estudiante_id } = req.params;
      const snapshot = await db
        .collection(COLLECTION)
        .where('estudiante_id', '==', estudiante_id)
        .get();

      const notas = {};
      snapshot.forEach((doc) => {
        const data = doc.data();
        notas[data.materia] = data.nota;
      });

      const materias = ['desarrollo_web', 'poo', 'base_datos'];
      let total = 0;
      let count = 0;
      materias.forEach((m) => {
        if (notas[m] !== undefined) {
          total += notas[m];
          count++;
        }
      });

      const promedio = count > 0 ? Math.round((total / count) * 100) / 100 : 0;

      return res.json({ notas, promedio });
    } catch (error) {
      console.error('Error al obtener resumen:', error);
      return res.status(500).json({ error: 'Error al obtener datos.' });
    }
  },
};

module.exports = gradeController;
