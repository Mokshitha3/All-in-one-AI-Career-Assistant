import { Navigate } from "react-router-dom";

import { getSession } from "../services/authService";

function ProtectedRoute({ children, roles = [] }) {
  const session = getSession();

  if (!session?.access_token) {
    return <Navigate to="/auth" replace />;
  }

  if (roles.length && !roles.includes(session.role)) {
    return <Navigate to={session.role === "recruiter" ? "/recruiter" : "/dashboard"} replace />;
  }

  return children;
}

export default ProtectedRoute;
