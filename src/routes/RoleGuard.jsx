import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLE_ROUTES = {
  admin: '/admin/dashboard',
  coach: '/coach/dashboard',
  boxer: '/boxer/dashboard',
};

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('lionheart_auth_user') || 'null');
  } catch {
    return null;
  }
}

export const RoleGuard = ({ allowedRoles = [], children }) => {
  const location = useLocation();
  const auth = useAuth();
  const user = auth?.user ?? readStoredUser();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  const role = user.role || 'boxer';
  if (!allowedRoles.includes(role)) {
    const target = ROLE_ROUTES[role] || '/login';
    if (target === location.pathname) {
      return <Navigate to="/login" replace />;
    }
    return <Navigate to={target} replace />;
  }

  return children;
};