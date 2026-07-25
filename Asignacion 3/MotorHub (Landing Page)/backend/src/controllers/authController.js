const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db } = require('../config/firebase');
const { Profesor } = require('../models');

const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';
const JWT_EXPIRES = '24h';

const authController = {
  async register(req, res) {
    try {
      const { nombre, email, password } = req.body;

      if (!nombre || !email || !password) {
        return res.status(400).json({ error: 'Nombre, email y password son requeridos.' });
      }

      if (password.length < 6) {
        return res.status(400).json({ error: 'La password debe tener al menos 6 caracteres.' });
      }

      if (!Profesor.validarEmail(email)) {
        return res.status(400).json({ error: 'El email debe ser un correo institucional valido (@gmail.com).' });
      }

      if (!db) {
        return res.status(500).json({ error: 'Firebase no esta conectado.' });
      }

      const existing = await db.collection('profesores').where('email', '==', email).get();
      if (!existing.empty) {
        return res.status(409).json({ error: 'Ya existe un profesor con ese email.' });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const profesor = new Profesor(nombre, email, passwordHash);
      const docRef = await db.collection('profesores').add(profesor.aDiccionario());

      const token = jwt.sign(
        { id: docRef.id, email, nombre, rol: 'Profesor' },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES }
      );

      return res.status(201).json({
        mensaje: 'Profesor registrado exitosamente.',
        token,
        user: { id: docRef.id, nombre, email, rol: 'Profesor' },
      });
    } catch (error) {
      console.error('Error en registro:', error);
      return res.status(500).json({ error: 'Error interno del servidor.' });
    }
  },

  async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email y password son requeridos.' });
      }

      if (!db) {
        return res.status(500).json({ error: 'Firebase no esta conectado.' });
      }

      const snapshot = await db.collection('profesores').where('email', '==', email).get();
      if (snapshot.empty) {
        return res.status(401).json({ error: 'Credenciales invalidas.' });
      }

      const doc = snapshot.docs[0];
      const data = doc.data();

      const validPassword = await bcrypt.compare(password, data.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Credenciales invalidas.' });
      }

      const token = jwt.sign(
        { id: doc.id, email: data.email, nombre: data.nombre, rol: data.rol },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES }
      );

      return res.json({
        mensaje: 'Login exitoso.',
        token,
        user: { id: doc.id, nombre: data.nombre, email: data.email, rol: data.rol },
      });
    } catch (error) {
      console.error('Error en login:', error);
      return res.status(500).json({ error: 'Error interno del servidor.' });
    }
  },

  async getProfile(req, res) {
    try {
      if (!db) return res.status(500).json({ error: 'Firebase no esta conectado.' });

      const doc = await db.collection('profesores').doc(req.user.id).get();
      if (!doc.exists) {
        return res.status(404).json({ error: 'Profesor no encontrado.' });
      }

      const data = doc.data();
      delete data.password;
      return res.json({ id: doc.id, ...data });
    } catch (error) {
      console.error('Error al obtener perfil:', error);
      return res.status(500).json({ error: 'Error interno del servidor.' });
    }
  },
};

module.exports = authController;
