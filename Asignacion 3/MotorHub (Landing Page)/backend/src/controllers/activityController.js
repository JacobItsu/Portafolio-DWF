const { db } = require('../config/firebase');

const COLLECTION = 'actividades';

const activityController = {
  async getAll(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { materia } = req.query;
      let query = db.collection(COLLECTION);

      if (materia) query = query.where('materia', '==', materia);

      const snapshot = await query.orderBy('fecha', 'desc').get();
      const actividades = [];

      snapshot.forEach((doc) => {
        actividades.push({ id: doc.id, ...doc.data() });
      });

      return res.json(actividades);
    } catch (error) {
      console.error('Error al obtener actividades:', error);
      return res.status(500).json({ error: 'Error al obtener datos.' });
    }
  },

  async create(req, res) {
    try {
      const { nombre, descripcion, materia, fecha } = req.body;

      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      if (!['desarrollo_web', 'poo', 'base_datos'].includes(materia)) {
        return res.status(400).json({ error: 'Materia no valida.' });
      }

      const docRef = await db.collection(COLLECTION).add({
        nombre,
        descripcion: descripcion || '',
        materia,
        fecha: fecha || new Date().toISOString().split('T')[0],
        profesor_id: req.user.id,
        created_at: new Date().toISOString(),
      });

      return res.status(201).json({
        mensaje: 'Actividad creada exitosamente.',
        id: docRef.id,
      });
    } catch (error) {
      console.error('Error al crear actividad:', error);
      return res.status(500).json({ error: 'Error al crear actividad.' });
    }
  },

  async update(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { nombre, descripcion, materia, fecha } = req.body;
      const updateData = {};
      if (nombre) updateData.nombre = nombre;
      if (descripcion !== undefined) updateData.descripcion = descripcion;
      if (materia) updateData.materia = materia;
      if (fecha) updateData.fecha = fecha;

      await db.collection(COLLECTION).doc(req.params.id).update(updateData);

      return res.json({ mensaje: 'Actividad actualizada.' });
    } catch (error) {
      console.error('Error al actualizar actividad:', error);
      return res.status(500).json({ error: 'Error al actualizar.' });
    }
  },

  async delete(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      await db.collection(COLLECTION).doc(req.params.id).delete();

      return res.json({ mensaje: 'Actividad eliminada.' });
    } catch (error) {
      console.error('Error al eliminar actividad:', error);
      return res.status(500).json({ error: 'Error al eliminar.' });
    }
  },
};

module.exports = activityController;
