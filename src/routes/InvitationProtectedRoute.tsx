// import { Navigate, useLocation } from "react-router-dom";
// import { useAppSelector } from "@/hooks/useRedux";
// import { selectCurrentUser } from "@/redux/features/auth/authSlice";

// /**
//  * Protects a route so only authenticated users can access it.
//  * If not logged in, redirects to /login and remembers where the user came from.
//  */
// export default function InvitationProtectedRoute({ children }: any) {
//   const user = useAppSelector(selectCurrentUser);
//   const location = useLocation();

//   // Not logged in → redirect to login
//   if (!user) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }

//   // Logged in → allow access
//   return children;
// }

import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/hooks/useRedux";
import { selectCurrentUser } from "@/redux/features/auth/authSlice";

export default function InvitationProtectedRoute({ children }: any) {
  const user = useAppSelector(selectCurrentUser);
  const location = useLocation();
  console.log("iam location from protector route", location);
  if (!user) {
    // Pass the **entire location object** so pathname + search are preserved
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
