import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import RegisterForm from '../components/RegisterForm';
import Alert from '../../../components/Alert/Alert';

export default function RegisterPage() {
  const { isAuthenticated } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (showLogin) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Alert message={error} type="error" onClose={() => setError('')} />
      <RegisterForm
        onSwitchToLogin={() => setShowLogin(true)}
        onError={setError}
      />
    </>
  );
}
