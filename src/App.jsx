import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import { ProtectedRoute } from './routes/ProtectedRoute';
import { RoleGuard } from './routes/RoleGuard';

import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { BoxerDashboard } from './pages/boxer/BoxerDashboard';
import { CoachDashboard } from './pages/coach/CoachDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<LoginPage />} />

            {/* Boxer Protected Route */}
            <Route
              path="/boxer/dashboard"
              element={
                <ProtectedRoute>
                  <RoleGuard allowedRoles={['boxer']}>
                    <BoxerDashboard />
                  </RoleGuard>
                </ProtectedRoute>
              }
            />

            {/* Coach Protected Route */}
            <Route
              path="/coach/dashboard"
              element={
                <ProtectedRoute>
                  <RoleGuard allowedRoles={['coach']}>
                    <CoachDashboard />
                  </RoleGuard>
                </ProtectedRoute>
              }
            />

            {/* Admin Protected Route */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute>
                  <RoleGuard allowedRoles={['admin']}>
                    <AdminDashboard />
                  </RoleGuard>
                </ProtectedRoute>
              }
            />

            {/* Fallback Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  );
}