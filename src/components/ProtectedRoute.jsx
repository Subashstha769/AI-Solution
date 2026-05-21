// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  // No active session
  if (!user) {
    return <Navigate to={adminOnly ? "/admin-login" : "/login"} replace />;
  }

  // Strict Admin Email Protection check
  if (adminOnly) {
    const isAuthorizedAdmin = (user.role === 'admin' && user.email === 'subashstha769@gmail.com');
    if (!isAuthorizedAdmin) {
      return <Navigate to="/admin-login" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
