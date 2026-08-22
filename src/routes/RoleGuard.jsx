import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const RoleGuard = ({ allowedRoles, children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // Redirect to respective dashboard if unauthorized for this specific role route
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    if (user.role === 'coach') return <Navigate to="/coach/dashboard" replace />;
    return <Navigate to="/boxer/dashboard" replace />;
  }

  return children;
};