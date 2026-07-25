import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import AuthLayout from './layouts/AuthLayout/AuthLayout';
import DashboardLayout from './layouts/DashboardLayout/DashboardLayout';

import LoginPage from './features/auth/pages/LoginPage';
import RegisterPage from './features/auth/pages/RegisterPage';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import StudentsPage from './features/students/pages/StudentsPage';
import StudentDetailPage from './features/students/pages/StudentDetailPage';
import GradesPage from './features/grades/pages/GradesPage';
import ActivitiesPage from './features/activities/pages/ActivitiesPage';
import ImprovementsPage from './features/improvements/pages/ImprovementsPage';
import SendReportPage from './features/emails/pages/SendReportPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
}

function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;
  return children;
}

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'estudiantes', element: <StudentsPage /> },
      { path: 'estudiantes/:id', element: <StudentDetailPage /> },
      { path: 'notas', element: <GradesPage /> },
      { path: 'actividades', element: <ActivitiesPage /> },
      { path: 'mejoras', element: <ImprovementsPage /> },
      { path: 'enviar-reportes', element: <SendReportPage /> },
    ],
  },
  {
    path: '/',
    element: (
      <PublicRoute>
        <AuthLayout />
      </PublicRoute>
    ),
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
