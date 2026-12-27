import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import lionHeartLogo from '../../assets/lion-heart-logo.png';
import heroBoxingImg from '../../assets/hero-boxing2.jpg';
import { CLUB_STANDARDS_ITEMS, NAV_ITEMS } from './coachHelpers.jsx';

export function CoachShell({
  activeTab,
  onSelectTab,
  drawerOpen,
  onToggleDrawer,
  onLogout,
  totalAthletes,
  lowAttendanceCount,
  currentNavLabel,
  statusMessage,
  children,
}) {
  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => e.key === 'Escape' && onToggleDrawer(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen, onToggleDrawer]);

  return (
    <div className="min-h-screen relative flex flex-col bg-slate-50/85 text-slate-900 font-sans antialiased overflow-x-hidden">
      <style>{`
        @keyframes lhMarquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        .lh-marquee-track { display: flex; width: max-content; animation: lhMarquee 28s linear infinite; }
        .lh-marquee-wrap:hover .lh-marquee-track { animation-play-state: paused; }
      `}</style>

      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -inset-4 bg-cover bg-center bg-no-repeat scale-105 blur-[5px] opacity-35"
          style={{ backgroundImage: `url(${heroBoxingImg})` }}
        />
        <div className="absolute inset-0 bg-white/65" />
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => onToggleDrawer(false)} />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-white text-slate-900 border-r-2 border-[#C8102E] flex flex-col justify-between p-5 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2.5">
                  <img src={lionHeartLogo} alt="Lion Heart" className="h-9 w-auto object-contain" />
                  <div className="leading-none">
                    <p className="text-sm font-black uppercase tracking-wider text-slate-900">Lion Heart</p>
                    <p className="text-[10px] font-bold text-[#C8102E] mt-1">Coach Panel</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleDrawer(false)}
                  aria-label="Close sidebar"
                  className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 font-black"
                >
                  &times;
                </button>
              </div>
              <nav className="mt-5 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectTab(item.id);
                        onToggleDrawer(false);
                      }}
                      className={`w-full flex items-center justify-between rounded-md px-4 py-2.5 text-xs font-black uppercase tracking-[0.06em] ${
                        active ? 'bg-[#C8102E] text-white' : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.id === 'watchlist' && lowAttendanceCount > 0 && (
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] ${
                            active ? 'bg-white text-[#C8102E]' : 'bg-rose-100 text-[#C8102E]'
                          }`}
                        >
                          {lowAttendanceCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="mt-6 w-full rounded-md bg-white hover:bg-rose-50 text-[#C8102E] border border-[#C8102E]/40 text-xs font-black uppercase px-4 py-3"
            >
              Sign Out
            </button>
          </aside>
        </div>
      )}

      <div className="relative z-10 bg-[#0B1528] text-white border-b border-[#C8102E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-center sm:justify-between text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em]">
          <span>Coach Command Desk &bull; Pravin Gohil</span>
          <div className="hidden sm:flex items-center gap-5 text-slate-200">
            <span>
              Registered: <strong className="text-[#F59E0B]">{totalAthletes}</strong>
            </span>
            <span>|</span>
            <span>
              &lt;70% Watchlist: <strong className="text-[#F59E0B]">{lowAttendanceCount}</strong>
            </span>
          </div>
        </div>
      </div>

      <header className="relative z-10 px-4 sm:px-6 lg:px-10 py-3 bg-white/92 backdrop-blur-md border-b-2 border-[#C8102E]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleDrawer(true)}
              aria-label="Open navigation sidebar"
              className="w-9 h-9 rounded-md bg-white hover:bg-rose-50 text-[#C8102E] border border-slate-300 flex flex-col items-center justify-center gap-1"
            >
              <span className="w-4 h-0.5 bg-current" />
              <span className="w-4 h-0.5 bg-current" />
              <span className="w-4 h-0.5 bg-current" />
            </button>
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={lionHeartLogo} alt="Lion Heart" className="h-10 w-auto object-contain" />
              <div className="leading-none">
                <span className="block text-base font-black uppercase text-slate-900">Lion Heart</span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#C8102E] mt-1">
                  Coach Dashboard
                </span>
              </div>
            </Link>
          </div>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-md bg-white hover:bg-slate-100 text-slate-800 text-xs font-black uppercase px-4 py-2 border border-slate-300"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Sports Marquee Ticker */}
      <div className="relative z-10 lh-marquee-wrap bg-gradient-to-r from-[#C8102E] via-[#B91C1C] to-[#0B1528] text-white overflow-hidden py-2.5 border-b border-slate-200">
        <div className="lh-marquee-track flex items-center gap-10 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em]">
          {[...CLUB_STANDARDS_ITEMS, ...CLUB_STANDARDS_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#F59E0B] text-base leading-none">&diams;</span>
            </span>
          ))}
        </div>
      </div>

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-6 h-[3px] bg-[#C8102E]" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C8102E]">
                Head Coach Control &bull; {currentNavLabel}
              </span>
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-slate-900">
              {currentNavLabel}
            </h1>
          </div>
          {statusMessage && (
            <span className="rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold px-3.5 py-2">
              {statusMessage}
            </span>
          )}
        </div>
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/95 text-slate-700 border-t-2 border-[#C8102E] py-5 px-4 sm:px-6 lg:px-10 mt-8 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p className="font-semibold uppercase tracking-[0.12em]">
            &copy; 2026 Lion Heart Boxing Club &bull; Coach{' '}
            <strong className="text-[#C8102E]">Pravin Gohil</strong>
          </p>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=18.9609236,72.8363786"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C8102E] hover:underline font-bold transition-colors"
          >
            Near St. Joseph Sunny Skies &rarr;
          </a>
        </div>
      </footer>
    </div>
  );
}