import { Navigate } from "react-router-dom";
import { useAuth } from "../lib/hooks/useAuth";
import Layout from "../components/shared/Layout";

export const ProtectedRoute = () => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" />;
  }

  return <Layout />;
};
