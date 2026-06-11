import { Navigate, Outlet } from "react-router-dom";
import Loader from "../components/common/Loader.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function WartawanRoute() {
  const { user, loading } = useAuth();
  if (loading) return <Loader />;
  return user?.role === "wartawan" ? <Outlet /> : <Navigate to="/login" replace />;
}
