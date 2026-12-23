import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children }) {
  const { currentUser, isAdmin, loading } = useAuth();

  if (loading) return null; // wait for session restore

  if (!currentUser || isAdmin) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
