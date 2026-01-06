import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  console.log("Token encontrado:", token);  // Para verificar si el token está presente
  return token ? children : <Navigate to="/login" replace />;
}