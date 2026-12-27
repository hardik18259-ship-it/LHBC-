import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

import { ProtectedRoute } from './routes/ProtectedRoute';
import { RoleGuard } from './routes/RoleGuard';

import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { SignupPage } from './pages/auth/SignupPage';
import { BoxerDashboard } from './pages/boxer/BoxerDashboard';
import { CoachDashboard } from './pages/coach/CoachDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

const ALLOWED_COACH_EMAIL = 'pravin@gmail.com';
const SESSION_KEY = 'lionheart_auth_user';

function CoachAccountGuard({ children }) {
  const auth = useAuth() || {};
  let sessionEmail = '';

  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      sessionEmail = String(JSON.parse(raw)?.email || '').trim().toLowerCase();
    }
  } catch {
    sessionEmail = '';
  }

  const activeEmail = String(auth.user?.email || sessionEmail).trim().toLowerCase();

  if (activeEmail !== ALLOWED_COACH_EMAIL) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 text-[#0B1528] font-sans">
          <div className="max-w-lg w-full bg-white border border-slate-200 border-t-4 border-t-[#C8102E] rounded-2xl p-6 shadow-md">
            <h1 className="text-lg font-black uppercase tracking-tight">
              Lion Heart Render Error
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              A runtime error occurred while rendering this view:
            </p>
            <pre className="mt-3 text-xs bg-slate-100 text-[#C8102E] p-3 rounded-xl overflow-auto whitespace-pre-wrap">
              {this.state.error?.message || String(this.state.error)}
            </pre>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-xl bg-[#0B1528] text-white text-xs font-black uppercase tracking-[0.08em] px-4 py-2.5"
              >
                Reload App
              </button>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=18.9609236,72.8363786"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white text-[#0B1528] border border-slate-300 text-xs font-black uppercase tracking-[0.08em] px-4 py-2.5"
              >
                Gym Directions
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />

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

              {/* Coach Protected Route (restricted to pravin@gmail.com) */}
              <Route
                path="/coach/dashboard"
                element={
                  <ProtectedRoute>
                    <RoleGuard allowedRoles={['coach']}>
                      <CoachAccountGuard>
                        <CoachDashboard />
                      </CoachAccountGuard>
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
    </ErrorBoundary>
  );
}