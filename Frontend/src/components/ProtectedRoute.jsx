import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getUserInfo, isAuthenticated } from "../utils/auth";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const location = useLocation();

  if (!isAuthenticated()) {
    // Preserve the intended destination so login can redirect back
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const role = getUserInfo()?.role;
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
