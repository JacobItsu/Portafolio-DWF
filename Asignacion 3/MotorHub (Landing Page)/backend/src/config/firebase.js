const { initializeApp, cert } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const path = require('path');

let db = null;

try {
  const serviceAccount = require(path.join(__dirname, '../../firebase-key.json'));

  initializeApp({
    credential: cert(serviceAccount),
  });

  db = getFirestore();
  console.log('Firebase Firestore conectado correctamente.');
} catch (error) {
  console.error('Error al conectar con Firebase:', error.message);
  db = null;
}

module.exports = { db };
