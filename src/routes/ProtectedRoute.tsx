import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";

/**
 * Generic protected route — only allows access to logged-in users.
 * If not logged in, redirects to /login and remembers the previous route.
 */
export default function ProtectedRoute({ children }: any) {
  const user = useAppSelector(selectCurrentUser);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
