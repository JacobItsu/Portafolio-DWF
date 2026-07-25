const { db } = require('../config/firebase');
const emailService = require('../services/emailService');

const emailController = {
  async sendReport(req, res) {
    try {
      const { estudiante_id } = req.body;

      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      const studentDoc = await db.collection('estudiantes').doc(estudiante_id).get();
      if (!studentDoc.exists) {
        return res.status(404).json({ error: 'Estudiante no encontrado.' });
      }

      const studentData = studentDoc.data();

      const gradesSnapshot = await db
        .collection('notas')
        .where('estudiante_id', '==', estudiante_id)
        .get();

      const notas = {};
      gradesSnapshot.forEach((doc) => {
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

      const improvementsSnapshot = await db
        .collection('mejoras')
        .where('estudiante_id', '==', estudiante_id)
        .get();

      const mejoras = [];
      improvementsSnapshot.forEach((doc) => {
        mejoras.push(doc.data());
      });

      await emailService.sendStudentReport(studentData.email, {
        nombre: studentData.nombre,
        notas,
        promedio,
        mejoras,
      });

      return res.json({
        mensaje: `Reporte enviado a ${studentData.email}`,
      });
    } catch (error) {
      console.error('Error al enviar reporte:', error.message || error);
      return res.status(500).json({
        error: 'Error al enviar el correo.',
        detalles: error.message || 'Error desconocido',
      });
    }
  },

  async sendBulk(req, res) {
    try {
      const { estudiante_ids } = req.body;

      if (!db) return res.status(500).json({ error: 'Firebase no conectado.' });

      if (!estudiante_ids || !Array.isArray(estudiante_ids) || estudiante_ids.length === 0) {
        return res.status(400).json({ error: 'Se requiere una lista de IDs de estudiantes.' });
      }

      const results = [];

      for (const id of estudiante_ids) {
        try {
          const studentDoc = await db.collection('estudiantes').doc(id).get();
          if (!studentDoc.exists) {
            results.push({ id, status: 'no encontrado' });
            continue;
          }

          const studentData = studentDoc.data();

          const gradesSnapshot = await db
            .collection('notas')
            .where('estudiante_id', '==', id)
            .get();

          const notas = {};
          gradesSnapshot.forEach((doc) => {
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

          const improvementsSnapshot = await db
            .collection('mejoras')
            .where('estudiante_id', '==', id)
            .get();

          const mejoras = [];
          improvementsSnapshot.forEach((doc) => {
            mejoras.push(doc.data());
          });

          await emailService.sendStudentReport(studentData.email, {
            nombre: studentData.nombre,
            notas,
            promedio,
            mejoras,
          });

          results.push({ id, email: studentData.email, status: 'enviado' });
        } catch (err) {
          results.push({ id, status: 'error', error: err.message });
        }
      }

      return res.json({ mensaje: 'Proceso de envio completado.', results });
    } catch (error) {
      console.error('Error en envio masivo:', error.message || error);
      return res.status(500).json({
        error: 'Error al enviar correos.',
        detalles: error.message || 'Error desconocido',
      });
    }
  },
};

module.exports = emailController;
