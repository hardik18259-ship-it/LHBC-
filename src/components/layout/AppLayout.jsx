import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const AppLayout = ({ children, roleTitle, navLinks = [] }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleNavClick = (link) => {
    setSidebarOpen(false);
    if (link.path) {
      navigate(link.path);
    } else if (link.onClick) {
      link.onClick();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 text-slate-100 font-sans flex flex-col">
      {/* Navbar Header */}
      <header className="bg-slate-900/90 backdrop-blur-md border-b border-blue-900/50 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Hamburger Trigger */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2.5 rounded-xl bg-blue-950/80 hover:bg-red-600/20 hover:border-red-500/50 text-white transition border border-blue-800/60 focus:outline-none cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {sidebarOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="bg-red-600 text-white px-2.5 py-1 rounded-lg font-black tracking-widest text-sm shadow-md">
                LH
              </div>
              <span className="font-black text-lg tracking-tight hidden sm:inline-block text-white">
                LION HEART <span className="text-red-500">BOXING</span>
              </span>
            </Link>
          </div>

          {/* User Badge */}
          {user ? (
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-white">{user.name}</p>
                <p className="text-[10px] text-red-400 font-extrabold uppercase tracking-wider">{roleTitle || user.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider px-3.5 py-2 rounded-xl transition shadow-md cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2 rounded-xl transition shadow-md"
            >
              Sign In
            </Link>
          )}
        </div>
      </header>

      <div className="flex-1 flex relative max-w-7xl w-full mx-auto">
        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-40 transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Interactive Sidebar */}
        <aside
          className={`fixed top-16 left-0 bottom-0 w-72 bg-slate-900/95 backdrop-blur-md text-white z-50 transform transition-transform duration-300 ease-in-out border-r border-blue-900/40 shadow-2xl flex flex-col justify-between ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-6 space-y-6 overflow-y-auto">
            <div>
              <span className="text-[10px] font-black text-red-500 uppercase tracking-widest block mb-1">
                PORTAL NAVIGATION
              </span>
              <h2 className="text-xl font-black tracking-tight text-white">{roleTitle || 'Main Menu'}</h2>
            </div>

            <nav className="space-y-2">
              <button
                onClick={() => handleNavClick({ path: '/' })}
                className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition cursor-pointer ${
                  location.pathname === '/' 
                    ? 'bg-blue-900/60 border border-blue-700 text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span>🏠</span>
                <span>Home Page</span>
              </button>

              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link)}
                  className={`w-full text-left flex items-center space-x-3 px-4 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition cursor-pointer ${
                    link.active
                      ? 'bg-red-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-red-600/20 hover:text-white hover:border-red-500/30 border border-transparent'
                  }`}
                >
                  <span className="text-sm">{link.icon || '🥊'}</span>
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6 border-t border-blue-900/40 bg-slate-950/80">
            <p className="text-xs font-bold text-slate-300">Lion Heart Boxing Club</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Established 2026 • Official Portal</p>
          </div>
        </aside>

        {/* Content Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full overflow-x-hidden">{children}</main>
      </div>
    </div>
  );
};