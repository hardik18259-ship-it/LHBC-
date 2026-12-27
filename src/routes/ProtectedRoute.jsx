import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem('lionheart_auth_user') || 'null');
  } catch {
    return null;
  }
}

export const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const auth = useAuth();
  const user = auth?.user ?? readStoredUser();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};