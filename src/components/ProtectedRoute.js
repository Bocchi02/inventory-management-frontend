import { Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

const ProtectedRoute = () => {
  const token = localStorage.getItem("token");

  return token ? <MainLayout /> : <Navigate to="/login" />;
};

export default ProtectedRoute;
