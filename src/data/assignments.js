const REPO_URL = 'https://github.com/JacobItsu/Portafolio-DWF/tree/main';

const assignments = [
  {
    id: 1,
    number: '01',
    title: 'Calculadora de Promedio Ponderado',
    subtitle: 'Enfoque Monolítico',
    description:
      'Calculadora de promedio ponderado desarrollada con HTML, CSS y JavaScript en una estructura monolítica. Permite ingresar notas con sus respectivos pesos, validación en tiempo real del porcentaje total y cálculo automático del promedio.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Monolítico'],
    folder: 'Asignacion%201',
  },
  {
    id: 2,
    number: '02',
    title: 'Calculadora de Promedio Ponderado',
    subtitle: 'Enfoque Modular',
    description:
      'Refactorización de la calculadora de promedio con arquitectura modular. El código fue separado en módulos independientes: utilidades, validación, almacenamiento local, cálculos, calificaciones y UI. Incluye selector de escala (0-5, 0-10, 0-100), historial de cálculos, tema oscuro/claro y calculadora de nota mínima necesaria.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Modular', 'localStorage'],
    folder: 'Asignacion%202',
  },
  {
    id: 3,
    number: '03',
    title: 'MotorHub - Landing Page',
    subtitle: 'Gestor de Notas ITSU',
    description:
      'Sistema web full-stack para el registro y gestión de calificaciones del Instituto Tecnológico Sitio Uno. Incluye autenticación con JWT, dashboard con estadísticas, gestión de estudiantes, registro de calificaciones por materia, actividades evaluativas, mejoramiento y envío de reportes por correo electrónico.',
    tags: ['React 19', 'Vite', 'Node.js', 'Express', 'Firebase', 'JWT'],
    folder: 'Asignacion%203',
  },
  {
    id: 4,
    number: '04',
    title: 'MotorHub - Documentación Técnica',
    subtitle: 'Consola de Desarrollo',
    description:
      'Documentación técnica completa del proyecto MotorHub. Incluye estructura del proyecto, sistema de dependencias, arquitectura de componentes, sistema de temas y estilos con CSS personalizado y Tailwind, flujo de datos, cálculos financieros, validaciones y buenas prácticas aplicadas.',
    tags: ['Markdown', 'Documentación', 'React', 'Tailwind CSS'],
    folder: 'Asignacion%204',
  },
  {
    id: 5,
    number: '05',
    title: 'StartDex',
    subtitle: 'API + Local Storage',
    description:
      'Aplicación de consulta de personajes inspirada en una Pokédex. Consume una API externa para obtener datos de personajes, implementa persistencia de datos con Local Storage para búsquedas recientes, y ofrece una interfaz responsiva con sistema de favoritos y detalle de personajes.',
    tags: ['React', 'Vite', 'API REST', 'Local Storage', 'CSS'],
    folder: 'Asignacion%205',
  },
];

export function getAssignments() {
  return assignments.map((a) => ({
    ...a,
    githubUrl: `${REPO_URL}/${a.folder}`,
  }));
}
