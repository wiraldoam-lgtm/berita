import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";

export default function PublicRoute() {
  const { user } = useAuth();
  if (!user) return <Outlet />;
  if (user.role === "admin") return <Navigate to="/admin" replace />;
  if (user.role === "wartawan") return <Navigate to="/wartawan" replace />;
  return <Navigate to="/" replace />;
}
