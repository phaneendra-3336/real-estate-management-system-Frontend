import { Navigate } from "react-router-dom";

const BuyerProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("access");
  const role = localStorage.getItem("role");

  if (!token || role !== "buyer") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default BuyerProtectedRoute;
