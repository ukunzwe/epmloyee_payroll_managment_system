import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darkblue-50">
        <div className="animate-spin rounded-full h-8 watch:h-6 xs:h-8 w-8 watch:w-6 xs:w-8 border-2 border-darkblue-600 border-t-transparent"></div>
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
