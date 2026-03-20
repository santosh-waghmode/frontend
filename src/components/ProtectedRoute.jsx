import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false, allowRoles = [] }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== "admin") return <Navigate to="/access-denied" replace />;
  if (allowRoles.length && !allowRoles.includes(user.role)) return <Navigate to="/access-denied" replace />;

  return children;
}
