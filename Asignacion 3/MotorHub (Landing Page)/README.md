# Gestor de Notas - ITSU

Sistema web full-stack para el registro y gestión de calificaciones del **Instituto Tecnológico Sitio Uno (ITSU)**.

## Tecnologías

| Capa | Tecnología |
|------|-----------|
| Frontend | React 19, React Router v7, Vite 8 |
| Backend | Node.js, Express 5 |
| Base de datos | Firebase Firestore |
| Correo | Gmail SMTP (Nodemailer) |
| Auth | JWT + bcrypt |

## Estructura del proyecto

```
Gestor de Notas/
├── backend/
│   ├── src/
│   │   ├── config/firebase.js
│   │   ├── controllers/       # auth, students, grades, activities, improvements, emails
│   │   ├── middleware/         # auth.js (JWT), validate.js
│   │   ├── models/index.js    # Persona, Profesor, Estudiante (OOP)
│   │   ├── routes/            # 6 archivos de rutas
│   │   ├── services/emailService.js
│   │   └── index.js           # Servidor Express
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/        # Alert, Modal, Loader
│   │   ├── context/AuthContext.jsx
│   │   ├── features/          # auth, dashboard, students, grades, activities, improvements, emails
│   │   ├── hooks/useApi.js
│   │   ├── layouts/           # AuthLayout, DashboardLayout + Sidebar
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env
│   ├── vite.config.js
│   └── package.json
├── firebase-key.json
└── README.md
```

## Requisitos previos

- Node.js >= 18
- npm
- Cuenta de Google (para Gmail SMTP y Firebase)

## Instalación

### 1. Clonar e instalar dependencias

```bash
# Instalar dependencias del backend
cd backend
npm install

# Instalar dependencias del frontend
cd ../frontend
npm install
```

### 2. Configurar Firebase

1. Ir a [Firebase Console](https://console.firebase.google.com)
2. Crear un proyecto o usar uno existente
3. Habilitar **Firestore Database**
4. Ir a **Configuración del proyecto** → **Cuentas de servicio** → **Generar nueva clave privada**
5. Descargar el archivo JSON y renombrarlo a `firebase-key.json`
6. Colocarlo en la raíz del proyecto y también en `backend/`

### 3. Configurar variables de entorno

**Backend** (`backend/.env`):

```env
PORT=3000
JWT_SECRET=tu_clave_secreta_aqui
GMAIL_USER=tu_correo@gmail.com
GMAIL_PASS=tu_contraseña_de_app
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):

```env
VITE_API_URL=http://localhost:3000
```

### 4. Generar contraseña de aplicación de Gmail

1. Ir a [https://myaccount.google.com/security](https://myaccount.google.com/security)
2. Activar la **verificación en 2 pasos** (si no está activa)
3. Ir a **Contraseñas de aplicaciones**
4. Seleccionar **Otra (nombre personalizado)** → escribir "Gestor de Notas"
5. Copiar la contraseña de 16 caracteres generada y pegarla en `GMAIL_PASS`

## Ejecución

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

El frontend estará disponible en `http://localhost:5173` y el backend en `http://localhost:3000`.

## Funcionalidades

- **Autenticación** - Registro e inicio de sesión de profesores con JWT
- **Dashboard** - Resumen con estadísticas y acceso rápido
- **Gestión de estudiantes** - Alta, baja, edición y búsqueda
- **Calificaciones** - Registro de notas por materia (0-20) con 3 asignaturas:
  - Desarrollo Web Frontend
  - Programación Orientada a Objetos
  - Base de Datos
- **Actividades** - Creación y gestión de actividades evaluativas
- **Mejoramiento** - Registro de oportunidades de mejora
- **Envío de reportes** - Envío de calificaciones por correo electrónico a los estudiantes

## Correo electrónico

Los reportes se envían automáticamente a los estudiantes usando el formato de correo de ITSU:

- `nombreapellido.itsu@gmail.com`
- `nombre.apellido.itsu@gmail.com`

## API REST

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/auth/register` | Registrar profesor |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/profile` | Obtener perfil |
| GET | `/api/students` | Listar estudiantes |
| POST | `/api/students` | Crear estudiante |
| PUT | `/api/students/:id` | Actualizar estudiante |
| DELETE | `/api/students/:id` | Eliminar estudiante |
| GET | `/api/students/:id/grades` | Calificaciones del estudiante |
| POST | `/api/grades` | Registrar calificación |
| PUT | `/api/grades/:id` | Actualizar calificación |
| GET | `/api/activities` | Listar actividades |
| POST | `/api/activities` | Crear actividad |
| GET | `/api/improvements` | Listar mejoras |
| POST | `/api/improvements` | Registrar mejora |
| POST | `/api/emails/send-report` | Enviar reporte por correo |
| POST | `/api/emails/send-custom` | Enviar correo personalizado |
| POST | `/api/emails/send-bulk` | Enviar correos masivos |

## Licencia

ISC
