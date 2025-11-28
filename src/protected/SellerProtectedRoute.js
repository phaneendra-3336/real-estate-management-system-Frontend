import { Navigate } from "react-router-dom";

const SellerProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("access");
  const role = localStorage.getItem("role");

  if (!token || role !== "seller") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default SellerProtectedRoute;
