import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRole }) => {
  const role = localStorage.getItem("role"); // e.g. "admin" or "user"

  if (!role) {
    // Not logged in → go to login
    return <Navigate to="/login" replace />;
  }

  if (role !== allowedRole) {
    // Wrong role → redirect to their own dashboard
    return <Navigate to={`/${role}`} replace />;
  }

  return children;
};

export default ProtectedRoute;
