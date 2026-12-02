
import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function ProtectedRoute() {
  const { user, loading } = useAuth();

  // Wait until Firebase checks the saved session
  if (loading) {
    return (
      <div className="auth-loading">
        <h2>🎮 Loading EduPlay...</h2>
        <p>Checking your account...</p>
      </div>
    );
  }

  // If not logged in, redirect to Sign In
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in users can access the protected page
  return <Outlet />;
}

export default ProtectedRoute;
