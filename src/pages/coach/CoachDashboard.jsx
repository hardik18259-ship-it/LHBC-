import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ALLOWED_COACH_EMAIL, NAV_ITEMS, STORAGE_KEYS, readJson } from './coachHelpers.jsx';
import { useCoachData } from './useCoachData.jsx';
import { CoachShell } from './CoachShell.jsx';
import { CoachTabs } from './CoachTabs.jsx';

export const CoachDashboard = () => {
  const navigate = useNavigate();
  const auth = useAuth() || {};
  const [activeTab, setActiveTab] = useState('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const timerRef = useRef(null);

  const showNotice = (msg) => {
    setStatusMessage(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatusMessage(''), 2800);
  };

  const data = useCoachData(showNotice);

  const currentEmail = String(
    auth.user?.email || readJson(STORAGE_KEYS.SESSION, null)?.email || ''
  )
    .trim()
    .toLowerCase();

  if (currentEmail !== ALLOWED_COACH_EMAIL) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 text-slate-900">
        <div className="max-w-md w-full bg-white border border-slate-200 border-t-4 border-t-[#C8102E] rounded-md p-6 text-center space-y-3">
          <h1 className="text-lg font-black uppercase">Access Restricted</h1>
          <p className="text-xs text-slate-600">
            The Coach Dashboard is restricted to Head Coach Pravin Gohil.
          </p>
          <button
            type="button"
            onClick={() => navigate('/login', { replace: true })}
            className="rounded-md bg-[#C8102E] text-white text-xs font-black uppercase px-5 py-2.5"
          >
            Go to Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    setDrawerOpen(false);
    if (typeof auth.logout === 'function') auth.logout();
    else localStorage.removeItem(STORAGE_KEYS.SESSION);
    navigate('/login', { replace: true });
  };

  const copyForWhatsApp = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showNotice('Copied for WhatsApp.');
    } catch {
      showNotice('Copy failed — select and copy manually.');
    }
  };

  const currentNavLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Overview';

  return (
    <CoachShell
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      drawerOpen={drawerOpen}
      onToggleDrawer={setDrawerOpen}
      onLogout={handleLogout}
      totalAthletes={data.athleteList.length}
      lowAttendanceCount={data.lowAttendanceList.length}
      currentNavLabel={currentNavLabel}
      statusMessage={statusMessage}
    >
      <CoachTabs
        activeTab={activeTab}
        data={data}
        onNavigateTab={setActiveTab}
        onNotice={showNotice}
        onCopyWhatsApp={copyForWhatsApp}
      />
    </CoachShell>
  );
};

export default CoachDashboard;