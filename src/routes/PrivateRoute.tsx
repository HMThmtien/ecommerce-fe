import { Navigate } from 'react-router-dom';
import { useAuthStore } from '@/store/auth.store';

interface PrivateRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export function PrivateRoute({ children, requireAdmin = false }: PrivateRouteProps) {
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !user?.roles?.includes('ADMIN')) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

