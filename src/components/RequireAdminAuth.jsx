import { Navigate } from "react-router-dom";
import { isAdminLoggedIn } from "../data/authStore";

export default function RequireAdminAuth({ children }) {
  if (!isAdminLoggedIn()) {
    return <Navigate to="/admin-login" replace />;
  }
  return children;
}