import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";
import { Navigate, useLocation } from "react-router-dom";

const AdminRoute = ({ children }: any) => {
  const user = useAppSelector(selectCurrentUser);
  const location = useLocation();

  // Not logged in → send to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but NOT admin → send to normal dashboard or home
  if (user.role !== "ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};

export default AdminRoute;
