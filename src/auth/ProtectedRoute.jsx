// src/auth/ProtectedRoute.jsx
import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = () => {
  const accessToken = localStorage.getItem("accessToken");
  const location = useLocation();

  if (!accessToken) {
    // redirect to login, preserve the attempted path
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // if token exists → allow nested routes
  return <Outlet />;
};

export default ProtectedRoute;
