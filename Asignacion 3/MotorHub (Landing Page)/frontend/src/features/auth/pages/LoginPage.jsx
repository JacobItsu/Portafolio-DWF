import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import LoginForm from '../components/LoginForm';
import Alert from '../../../components/Alert/Alert';

export default function LoginPage() {
  const { isAuthenticated } = useAuth();
  const [showRegister, setShowRegister] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (showRegister) {
    return <Navigate to="/register" replace />;
  }

  return (
    <>
      <Alert message={error} type="error" onClose={() => setError('')} />
      <LoginForm
        onSwitchToRegister={() => setShowRegister(true)}
        onError={setError}
      />
    </>
  );
}
