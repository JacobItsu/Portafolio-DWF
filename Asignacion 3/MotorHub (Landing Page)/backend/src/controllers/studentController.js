const { db } = require('../config/firebase');
const { Estudiante } = require('../models');

const COLLECTION = 'estudiantes';

const studentController = {
  async getAll(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const snapshot = await db.collection(COLLECTION).orderBy('created_at', 'desc').get();
      const students = [];

      snapshot.forEach((doc) => {
        students.push({ id: doc.id, ...doc.data() });
      });

      return res.json(students);
    } catch (error) {
      console.error('Error al obtener estudiantes:', error);
      return res.status(500).json({ error: 'Error al obtener datos.' });
    }
  },

  async getById(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const doc = await db.collection(COLLECTION).doc(req.params.id).get();
      if (!doc.exists) {
        return res.status(404).json({ error: 'Estudiante no encontrado.' });
      }

      return res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
      console.error('Error al obtener estudiante:', error);
      return res.status(500).json({ error: 'Error al obtener datos.' });
    }
  },

  async create(req, res) {
    try {
      const { nombre, email } = req.body;

      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const estudiante = new Estudiante(nombre, email);
      const docRef = await db.collection(COLLECTION).add(estudiante.aDiccionario());

      return res.status(201).json({
        mensaje: 'Estudiante creado exitosamente.',
        id: docRef.id,
        data: estudiante.aDiccionario(),
      });
    } catch (error) {
      console.error('Error al crear estudiante:', error);
      return res.status(400).json({ error: error.message });
    }
  },

  async update(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const { nombre, email } = req.body;
      const updateData = {};
      if (nombre) updateData.nombre = nombre;
      if (email) updateData.email = email;

      await db.collection(COLLECTION).doc(req.params.id).update(updateData);

      return res.json({ mensaje: 'Estudiante actualizado.' });
    } catch (error) {
      console.error('Error al actualizar estudiante:', error);
      return res.status(500).json({ error: 'Error al actualizar.' });
    }
  },

  async delete(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      await db.collection(COLLECTION).doc(req.params.id).delete();

      return res.json({ mensaje: 'Estudiante eliminado.' });
    } catch (error) {
      console.error('Error al eliminar estudiante:', error);
      return res.status(500).json({ error: 'Error al eliminar.' });
    }
  },
};

module.exports = studentController;
