class Persona {
  constructor(nombre) {
    if (!nombre || !String(nombre).trim()) {
      throw new Error('El nombre no puede estar vacio.');
    }
    this.nombre = String(nombre).trim();
  }

  obtenerRol() {
    return 'Persona Generica';
  }
}

class Profesor extends Persona {
  constructor(nombre, email, passwordHash, materias = []) {
    super(nombre);
    this.email = email;
    this.password = passwordHash;
    this.materias = materias;
    this.rol = 'Profesor';
  }

  obtenerRol() {
    return 'Profesor';
  }

  aDiccionario() {
    return {
      nombre: this.nombre,
      email: this.email,
      password: this.password,
      materias: this.materias,
      rol: this.rol,
      created_at: new Date().toISOString(),
    };
  }

  static validarEmail(email) {
    const regex = /^[a-zA-Z0-9._]+@gmail\.com$/;
    return regex.test(email);
  }
}

class Estudiante extends Persona {
  static MIN_NOTA = 0.0;
  static MAX_NOTA = 20.0;
  static MATERIAS = ['desarrollo_web', 'poo', 'base_datos'];

  constructor(nombre, email) {
    super(nombre);
    this.email = email;
    this.rol = 'Estudiante';
  }

  obtenerRol() {
    return 'Estudiante';
  }

  static validarNota(nota) {
    if (typeof nota !== 'number' || isNaN(nota)) {
      throw new Error('La nota debe ser un valor numerico.');
    }
    if (nota < this.MIN_NOTA || nota > this.MAX_NOTA) {
      throw new Error(
        `La nota (${nota}) debe estar entre ${this.MIN_NOTA} y ${this.MAX_NOTA}.`
      );
    }
  }

  aDiccionario() {
    return {
      nombre: this.nombre,
      email: this.email,
      rol: this.rol,
      created_at: new Date().toISOString(),
    };
  }
}

module.exports = { Persona, Profesor, Estudiante };
