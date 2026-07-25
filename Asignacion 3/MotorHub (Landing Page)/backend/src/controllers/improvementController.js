const { db } = require('../config/firebase');

const COLLECTION = 'mejoras';

const improvementController = {
  async getAll(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { estudiante_id, materia } = req.query;
      let query = db.collection(COLLECTION);

      if (estudiante_id) query = query.where('estudiante_id', '==', estudiante_id);
      if (materia) query = query.where('materia', '==', materia);

      const snapshot = await query.orderBy('created_at', 'desc').get();
      const mejoras = [];

      snapshot.forEach((doc) => {
        mejoras.push({ id: doc.id, ...doc.data() });
      });

      return res.json(mejoras);
    } catch (error) {
      console.error('Error al obtener mejoras:', error);
      return res.status(500).json({ error: 'Error al obtener datos.' });
    }
  },

  async create(req, res) {
    try {
      const { estudiante_id, materia, aspecto, descripcion } = req.body;

      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      if (!['desarrollo_web', 'poo', 'base_datos'].includes(materia)) {
        return res.status(400).json({ error: 'Materia no valida.' });
      }

      const docRef = await db.collection(COLLECTION).add({
        estudiante_id,
        materia,
        aspecto,
        descripcion: descripcion || '',
        profesor_id: req.user.id,
        created_at: new Date().toISOString(),
      });

      return res.status(201).json({
        mensaje: 'Mejora registrada exitosamente.',
        id: docRef.id,
      });
    } catch (error) {
      console.error('Error al crear mejora:', error);
      return res.status(500).json({ error: 'Error al crear mejora.' });
    }
  },

  async update(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { aspecto, descripcion } = req.body;
      const updateData = {};
      if (aspecto) updateData.aspecto = aspecto;
      if (descripcion !== undefined) updateData.descripcion = descripcion;

      await db.collection(COLLECTION).doc(req.params.id).update(updateData);

      return res.json({ mensaje: 'Mejora actualizada.' });
    } catch (error) {
      console.error('Error al actualizar mejora:', error);
      return res.status(500).json({ error: 'Error al actualizar.' });
    }
  },

  async delete(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      await db.collection(COLLECTION).doc(req.params.id).delete();

      return res.json({ mensaje: 'Mejora eliminada.' });
    } catch (error) {
      console.error('Error al eliminar mejora:', error);
      return res.status(500).json({ error: 'Error al eliminar.' });
    }
  },
};

module.exports = improvementController;
