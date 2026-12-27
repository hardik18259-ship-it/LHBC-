import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import lionHeartLogo from '../../assets/lion-heart-logo.png';
import heroBoxingImg from '../../assets/hero-boxing2.jpg';
import { useAuth } from '../../context/AuthContext';
import { BoxerEntryForm } from './BoxerEntryForm';
import { ProfilePage } from './ProfilePage';
import { ChatPage } from './ChatPage';
import { TimerPage } from './TimerPage';

const SESSION_KEY = 'lionheart_auth_user';
const ATTENDANCE_KEY = 'lh_boxer_attendance_records';
const GEAR_KEY = 'lh_boxer_gear_checklist';
const PROFILE_KEY = 'lh_boxer_profiles';
const WEIGHT_LOG_KEY = 'lh_boxer_weight_logs';
const FEE_HISTORY_KEY = 'lh_boxer_fee_history';

const CLUB_STANDARDS_ITEMS = [
  'MONDAY – FRIDAY BATCHES',
  '30+ YEARS IN BOXING',
  '20+ YEARS COACHING EXPERIENCE',
  'HEAD COACH: PRAVIN GOHIL',
  'BOXING & TOTAL FITNESS',
  'WEIGHT LOSS & WEIGHT GAIN DIET GUIDANCE',
  'GIRLS & BOYS TRAINED TOGETHER',
  'AGE 5+ WELCOME',
  'SAFE & SUPERVISED ENVIRONMENT',
];

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'stats', label: 'Stats & Graphs' },
  { id: 'attendance', label: 'Calendar & Fees' },
  { id: 'profile', label: 'Profile & ID Card' },
  { id: 'entry', label: 'Athlete Form' },
  { id: 'timer', label: 'Round Timer' },
  { id: 'chat', label: 'Club Chat' },
];

const DEFAULT_GEAR = [
  { id: 'wraps', label: 'Hand wraps (180" or youth fit)', checked: true },
  { id: 'mouthguard', label: 'Mouthguard (sparring/drills)', checked: false },
  { id: 'water', label: 'Hydration bottle & towel', checked: true },
  { id: 'shoes', label: 'Clean indoor training shoes', checked: true },
];

const DEFAULT_NOTICES = [
  {
    id: 'n1',
    title: 'Hand Wraps & Water Mandatory',
    body: 'All Batch 1 & Batch 2 boxers must carry wrapped hands and a hydration bottle before stepping onto the mat.',
    date: 'Coach Pravin Gohil',
  },
  {
    id: 'n2',
    title: 'Fee Receipt Verification',
    body: 'Show your monthly fee receipt (₹1,000) to the coach desk so your dashboard badge updates to Verified.',
    date: 'Club Desk',
  },
  {
    id: 'n3',
    title: 'Holiday Schedule Notice',
    body: 'Soft slate dates mark public holidays; crimson-tinted dates mark club holidays assigned by coaching staff.',
    date: 'Schedule Update',
  },
];

const DEFAULT_WEIGHT_HISTORY = [
  { label: 'Wk 1', value: 64.5 },
  { label: 'Wk 2', value: 63.8 },
  { label: 'Wk 3', value: 63.2 },
  { label: 'Wk 4', value: 62.6 },
  { label: 'Wk 5', value: 62.1 },
  { label: 'Wk 6', value: 61.5 },
];

const DEFAULT_COACH_NOTES = [
  {
    id: 'c1',
    session: 'Heavy Bag & Guard',
    note: 'Keep elbows tucked on body hooks and reset hands to chin after every combination.',
    by: 'Coach Pravin Gohil',
  },
  {
    id: 'c2',
    session: 'Footwork Check',
    note: 'Balance on pivots improved; ready for controlled partner defense drills.',
    by: 'Coach Pravin Gohil',
  },
];

const DEFAULT_FEE_HISTORY = [
  { id: 'f1', period: 'Entry Fee', amount: '₹500', receipt: 'Desk #104', status: 'Verified' },
  { id: 'f2', period: 'Current Month', amount: '₹1,000', receipt: 'Pending Receipt', status: 'Pending' },
];

const PUBLIC_HOLIDAYS_MMDD = new Set(['01-26', '08-15', '10-02', '12-25']);

const SKILL_BREAKDOWN = [
  { label: 'Stamina', value: 35, color: '#059669' },
  { label: 'Power', value: 25, color: '#0284C7' },
  { label: 'Speed', value: 22, color: '#7C3AED' },
  { label: 'Defense', value: 18, color: '#E11D48' },
];

const WEIGHT_CLASSES = [
  { max: 48, label: 'Pinweight' },
  { max: 51, label: 'Flyweight' },
  { max: 54, label: 'Bantamweight' },
  { max: 57, label: 'Featherweight' },
  { max: 60, label: 'Lightweight' },
  { max: 63.5, label: 'Light Welterweight' },
  { max: 67, label: 'Welterweight' },
  { max: 71, label: 'Light Middleweight' },
  { max: 75, label: 'Middleweight' },
  { max: 81, label: 'Light Heavyweight' },
  { max: 91, label: 'Heavyweight' },
  { max: Infinity, label: 'Super Heavyweight' },
];

function getWeightClassBadge(weightKg) {
  const numeric = Number(weightKg);
  if (!Number.isFinite(numeric) || numeric <= 0) return 'Unassigned Class';
  const match = WEIGHT_CLASSES.find((division) => numeric <= division.max);
  return match ? match.label : 'Super Heavyweight';
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function toIsoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const BoxerDashboard = () => {
  const navigate = useNavigate();
  const auth = useAuth() || {};
  const [activeTab, setActiveTab] = useState('overview');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileVersion, setProfileVersion] = useState(0);

  const sessionUser = readJson(SESSION_KEY, null);
  const profiles = readJson(PROFILE_KEY, {});
  const baseUser = auth.user || sessionUser || {
    name: 'Athlete',
    email: 'athlete@lionheart.club',
    batch: 'Batch 1 (04:30 PM – 06:00 PM)',
    age: '-',
  };

  const userKey = (baseUser.email || 'guest').toLowerCase();
  const savedProfile = profiles[userKey] || {};

  const [weightHistory, setWeightHistory] = useState(() => {
    const all = readJson(WEIGHT_LOG_KEY, {});
    return Array.isArray(all[userKey]) && all[userKey].length > 0
      ? all[userKey]
      : DEFAULT_WEIGHT_HISTORY;
  });
  const [weightInput, setWeightInput] = useState('');
  const [weightError, setWeightError] = useState('');

  const [feeHistory, setFeeHistory] = useState(() => {
    const all = readJson(FEE_HISTORY_KEY, {});
    return Array.isArray(all[userKey]) && all[userKey].length > 0
      ? all[userKey]
      : DEFAULT_FEE_HISTORY;
  });
  const [receiptPeriod, setReceiptPeriod] = useState('');
  const [receiptRef, setReceiptRef] = useState('');

  useEffect(() => {
    const all = readJson(WEIGHT_LOG_KEY, {});
    all[userKey] = weightHistory;
    localStorage.setItem(WEIGHT_LOG_KEY, JSON.stringify(all));
  }, [weightHistory, userKey]);

  useEffect(() => {
    const all = readJson(FEE_HISTORY_KEY, {});
    all[userKey] = feeHistory;
    localStorage.setItem(FEE_HISTORY_KEY, JSON.stringify(all));
  }, [feeHistory, userKey]);

  const latestWeight = weightHistory[weightHistory.length - 1]?.value;
  const currentWeight = savedProfile.weight ?? baseUser.weight ?? latestWeight;
  const weightClassBadge = getWeightClassBadge(currentWeight);

  const user = {
    ...baseUser,
    ...savedProfile,
    name: savedProfile.fullName || baseUser.name || 'Athlete',
    lhbcId: savedProfile.lhbcId || baseUser.lhbcId || 'Not Assigned Yet',
    bloodGroup: savedProfile.bloodGroup || baseUser.bloodGroup || 'O+',
    photoDataUrl: savedProfile.photoDataUrl || baseUser.photoDataUrl || '',
    weight: currentWeight,
    weightClass: weightClassBadge,
    feeVerified: Boolean(savedProfile.feeVerified),
    coachVerified: Boolean(savedProfile.coachVerified),
  };

  const today = new Date();
  const todayIso = toIsoDate(today);
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;

  const [attendanceMap] = useState(() => {
    const all = readJson(ATTENDANCE_KEY, {});
    if (all[userKey]) return all[userKey];
    return {
      [`${monthPrefix}-02`]: 'present',
      [`${monthPrefix}-03`]: 'present',
      [`${monthPrefix}-04`]: 'absent',
      [`${monthPrefix}-05`]: 'present',
      [`${monthPrefix}-09`]: 'club_holiday',
      [`${monthPrefix}-10`]: 'present',
      [`${monthPrefix}-11`]: 'present',
    };
  });

  const [gearItems, setGearItems] = useState(() => {
    const all = readJson(GEAR_KEY, {});
    return all[userKey] || DEFAULT_GEAR;
  });

  useEffect(() => {
    const all = readJson(GEAR_KEY, {});
    all[userKey] = gearItems;
    localStorage.setItem(GEAR_KEY, JSON.stringify(all));
  }, [gearItems, userKey]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const toggleGear = (id) => {
    setGearItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleAddWeight = (e) => {
    e.preventDefault();
    const parsed = Number(weightInput);
    if (!Number.isFinite(parsed) || parsed < 20 || parsed > 200) {
      setWeightError('Enter a valid weight between 20 and 200 kg.');
      return;
    }
    const rounded = Math.round(parsed * 10) / 10;
    const nextEntry = { label: `Log ${weightHistory.length + 1}`, value: rounded };
    setWeightHistory((prev) => [...prev, nextEntry]);

    const allProfiles = readJson(PROFILE_KEY, {});
    allProfiles[userKey] = {
      ...(allProfiles[userKey] || {}),
      weight: rounded,
      weightClass: getWeightClassBadge(rounded),
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(allProfiles));
    setProfileVersion((v) => v + 1);
    setWeightInput('');
    setWeightError('');
  };

  const handleAddReceipt = (e) => {
    e.preventDefault();
    const cleanPeriod = receiptPeriod.trim();
    const cleanRef = receiptRef.trim();
    if (!cleanPeriod || !cleanRef) return;
    setFeeHistory((prev) => [
      {
        id: `fee-${Date.now()}`,
        period: cleanPeriod,
        amount: '₹1,000',
        receipt: cleanRef,
        status: 'Pending',
      },
      ...prev,
    ]);
    setReceiptPeriod('');
    setReceiptRef('');
  };

  const handleLogout = () => {
    setDrawerOpen(false);
    if (typeof auth.logout === 'function') auth.logout();
    else localStorage.removeItem(SESSION_KEY);
    navigate('/login', { replace: true });
  };

  const monthLabel = today.toLocaleDateString([], { month: 'long', year: 'numeric' });
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarCells = [
    ...Array(firstDayOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const monthEntries = Object.entries(attendanceMap).filter(([d]) => d.startsWith(monthPrefix));
  const presentCount = monthEntries.filter(([, s]) => s === 'present').length;
  const absentCount = monthEntries.filter(([, s]) => s === 'absent').length;
  const totalMarked = Math.max(1, presentCount + absentCount);
  const attendancePct = Math.round((presentCount / totalMarked) * 100);
  const packedCount = gearItems.filter((g) => g.checked).length;

  const C = 263.89;
  const totalSkill = SKILL_BREAKDOWN.reduce((sum, s) => sum + s.value, 0) || 100;
  let runningOffset = 0;
  const skillSegments = SKILL_BREAKDOWN.map((s) => {
    const length = (s.value / totalSkill) * C;
    const seg = { ...s, length, offset: -runningOffset };
    runningOffset += length;
    return seg;
  });

  const minW = Math.min(...weightHistory.map((w) => w.value)) - 1;
  const maxW = Math.max(...weightHistory.map((w) => w.value)) + 1;
  const spanW = Math.max(1, maxW - minW);
  const linePoints = weightHistory.map((item, idx) => {
    const x =
      weightHistory.length === 1
        ? 200
        : 40 + (idx * 320) / (weightHistory.length - 1);
    const y = 140 - ((item.value - minW) / spanW) * 105;
    return { ...item, x, y };
  });
  const polylinePoints = linePoints.map((p) => `${p.x},${p.y}`).join(' ');
  const firstX = linePoints[0]?.x ?? 40;
  const lastX = linePoints[linePoints.length - 1]?.x ?? 360;
  const areaPoints = `${firstX},145 ${polylinePoints} ${lastX},145`;

  const firstWeight = weightHistory[0]?.value ?? 0;
  const weightDelta = Math.round((latestWeight - firstWeight) * 10) / 10;
  const weightDeltaPct = firstWeight ? ((weightDelta / firstWeight) * 100).toFixed(1) : '0.0';

  const currentNavLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Overview';
  void profileVersion;

  return (
    <div className="min-h-screen relative flex flex-col bg-slate-50/85 text-slate-900 font-sans antialiased overflow-x-hidden">
      <style>{`
        @keyframes lhMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes lhShadeSweep {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .lh-marquee-track {
          display: flex;
          width: max-content;
          animation: lhMarquee 28s linear infinite;
        }
        .lh-marquee-wrap:hover .lh-marquee-track {
          animation-play-state: paused;
        }
        .lh-shaded-strip {
          background: linear-gradient(90deg, #C8102E 0%, #9E0B22 48%, #7F091B 100%);
          background-size: 200% 100%;
          animation: lhShadeSweep 12s ease-in-out infinite;
        }
      `}</style>

      {/* Light-Blurred Felt Background Image */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none print:hidden">
        <div
          className="absolute -inset-4 bg-cover bg-center bg-no-repeat scale-105 blur-[5px] opacity-35"
          style={{ backgroundImage: `url(${heroBoxingImg})` }}
        />
        <div className="absolute inset-0 bg-white/65" />
      </div>

      {/* Hamburger Drawer Sidebar */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex print:hidden">
          <div className="fixed inset-0 bg-slate-900/40" onClick={() => setDrawerOpen(false)} />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-white text-slate-900 border-r-2 border-[#C8102E] flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img src={lionHeartLogo} alt="Lion Heart" className="h-9 w-auto object-contain shrink-0" />
                  <div className="leading-none min-w-0">
                    <p className="text-sm font-black uppercase tracking-wider text-slate-900 truncate">Lion Heart</p>
                    <p className="text-[10px] font-bold text-[#C8102E] mt-1 truncate">{user.lhbcId}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close sidebar"
                  className="w-8 h-8 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center text-sm font-black"
                >
                  &times;
                </button>
              </div>

              <div className="mt-4 px-2">
                <p className="text-xs font-black uppercase tracking-wide text-slate-900 truncate">{user.name}</p>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 mt-0.5">
                  Attendance Marked by Coach Only
                </p>
              </div>

              <nav className="mt-4 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setDrawerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between rounded-md px-4 py-2.5 text-xs font-black uppercase tracking-[0.08em] transition-colors ${
                        active
                          ? 'bg-[#C8102E] text-white'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full rounded-md bg-white hover:bg-rose-50 text-[#C8102E] border border-[#C8102E]/40 text-xs font-black uppercase tracking-[0.08em] px-4 py-3 transition-colors"
            >
              Sign Out
            </button>
          </aside>
        </div>
      )}

      {/* Top Info Bar */}
      <div className="relative z-10 bg-[#0B1528] text-white border-b border-[#C8102E]/40 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-center sm:justify-between text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
            </span>
            <span className="truncate">30+ Yrs in Boxing &bull; 20+ Yrs Coaching</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-slate-200">
            <span>Head Coach: <strong className="text-[#F59E0B]">Pravin Gohil</strong></span>
            <span className="text-slate-600">|</span>
            <span>Girls &amp; Boys Welcome (5+ Yrs)</span>
          </div>
        </div>
      </div>

      {/* Light Header with Full Non-Circular Logo */}
      <header className="relative z-10 px-4 sm:px-6 lg:px-10 py-3 bg-white/92 backdrop-blur-md text-slate-900 border-b-2 border-[#C8102E] print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation sidebar"
              className="w-9 h-9 rounded-md bg-white hover:bg-rose-50 text-[#C8102E] hover:text-slate-900 border border-slate-300 flex flex-col items-center justify-center gap-1 transition-colors shrink-0"
            >
              <span className="w-4 h-0.5 bg-current" />
              <span className="w-4 h-0.5 bg-current" />
              <span className="w-4 h-0.5 bg-current" />
            </button>

            <Link to="/" className="group inline-flex items-center gap-3">
              <img src={lionHeartLogo} alt="Lion Heart Boxing Club" className="h-10 w-auto object-contain shrink-0" />
              <div className="leading-none">
                <span className="block text-base font-black uppercase tracking-[0.06em] text-slate-900">Lion Heart</span>
                <span className="block text-[9px] font-bold uppercase tracking-[0.24em] text-[#C8102E] mt-1">Boxing Club</span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex rounded-md bg-rose-50 text-slate-800 text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 border border-[#C8102E]/30">
              ID: <strong className="text-[#C8102E] ml-1">{user.lhbcId}</strong>
            </span>
            <div className="hidden sm:block text-right leading-tight">
              <p className="text-xs font-black uppercase tracking-wide text-slate-900">{user.name}</p>
              <p className="text-[10px] font-bold text-[#C8102E]">Mon – Fri Batches</p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md bg-white hover:bg-slate-100 text-slate-800 text-xs font-black uppercase tracking-[0.08em] px-4 py-2 border border-slate-300 transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Moving Shaded Marquee */}
      <div className="relative z-10 lh-marquee-wrap lh-shaded-strip overflow-hidden text-white py-2.5 border-b border-[#C8102E]/50 print:hidden">
        <div className="lh-marquee-track items-center gap-6 text-[11px] font-black uppercase tracking-[0.16em]">
          {[...CLUB_STANDARDS_ITEMS, ...CLUB_STANDARDS_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-6 whitespace-nowrap">
              <span className="text-white">{item}</span>
              <span className="text-white/65 text-[10px]">&#9830;</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-6 h-[3px] bg-[#C8102E]" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C8102E]">
                01 / Club Standards &bull; {currentNavLabel}
              </span>
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-slate-900">{currentNavLabel}</h1>
          </div>
          <span className="rounded-md bg-white/95 text-slate-700 text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 border border-slate-300">
            Attendance Marked by Coach Only
          </span>
        </div>

        {/* OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Attendance Rate</p>
                <p className="mt-2 text-3xl font-black text-slate-900 tabular-nums">{attendancePct}%</p>
                <p className="mt-1 text-xs text-slate-600">{presentCount} present &bull; {absentCount} absent</p>
              </div>

              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#9E0B22] p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Fee Status</p>
                <p className={`mt-2 text-sm font-black uppercase ${user.feeVerified ? 'text-emerald-800' : 'text-[#C8102E]'}`}>
                  {user.feeVerified ? 'Verified by Coach' : 'Pending Verification'}
                </p>
                <p className="mt-1 text-xs text-slate-600">₹500 Entry &bull; ₹1,000 / mo</p>
              </div>

              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#4F46E5] p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Weight Class</p>
                <p className="mt-2 text-sm font-black text-indigo-900">{weightClassBadge}</p>
                <p className="mt-1 text-xs text-slate-600">Current: {currentWeight ?? '—'} kg</p>
              </div>

              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.16em] text-slate-500">Kit Readiness</p>
                <p className="mt-2 text-3xl font-black text-slate-900 tabular-nums">{packedCount}/{gearItems.length}</p>
                <p className="mt-1 text-xs text-slate-600">Essentials checked</p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="xl:col-span-2 space-y-5">
                <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-black uppercase tracking-[0.14em] text-slate-900">Club Notice Board</h2>
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#C8102E]">
                      {DEFAULT_NOTICES.length} Notices
                    </span>
                  </div>
                  <div className="space-y-3">
                    {DEFAULT_NOTICES.map((notice) => (
                      <div key={notice.id} className="rounded-md border border-slate-200 border-l-4 border-l-[#C8102E] bg-slate-50/90 p-4">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <p className="text-xs font-black uppercase tracking-wide text-slate-900">{notice.title}</p>
                          <span className="text-[10px] font-bold text-[#C8102E]">{notice.date}</span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed">{notice.body}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Coach Feedback & Session Notes */}
                <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#059669] p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-sm font-black uppercase tracking-[0.14em] text-slate-900">
                      Coach Feedback &amp; Notes
                    </h2>
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-sm">
                      Coach Led
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {DEFAULT_COACH_NOTES.map((item) => (
                      <div key={item.id} className="rounded-md border border-slate-200 bg-slate-50/90 p-3.5">
                        <p className="text-[11px] font-black uppercase tracking-wide text-slate-900">{item.session}</p>
                        <p className="text-xs text-slate-700 mt-1 leading-relaxed">{item.note}</p>
                        <p className="text-[10px] font-bold text-emerald-800 mt-2">{item.by}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-slate-700 p-6 flex flex-col justify-between h-fit">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-[0.14em] text-slate-900 mb-3">Gym Gear Checklist</h2>
                  <div className="space-y-2.5">
                    {gearItems.map((item) => (
                      <label key={item.id} className="flex items-center gap-2.5 text-xs font-medium text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() => toggleGear(item.id)}
                          className="h-4 w-4 rounded border-slate-300 accent-[#C8102E]"
                        />
                        <span className={item.checked ? 'line-through text-slate-400' : ''}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=18.9609236,72.8363786"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center rounded-md bg-[#C8102E] hover:bg-[#9E0B22] text-white text-xs font-black uppercase tracking-[0.08em] px-4 py-2.5 transition-colors"
                >
                  Directions &rarr;
                </a>
              </div>
            </div>
          </div>
        )}

        {/* STATS & GRAPHS + WEIGHT CHECK-IN */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#4F46E5] p-6">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="text-sm font-black uppercase tracking-[0.14em] text-slate-900">Weight Progression</h2>
                    <p className="text-xs text-slate-500">
                      {firstWeight} kg &rarr; {latestWeight} kg ({weightDelta >= 0 ? `+${weightDelta}` : weightDelta} kg)
                    </p>
                  </div>
                  <span className="text-[11px] font-black text-[#4F46E5] bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-sm">
                    {Number(weightDeltaPct) > 0 ? `+${weightDeltaPct}%` : `${weightDeltaPct}%`}
                  </span>
                </div>
                <svg viewBox="0 0 400 175" className="w-full h-48 overflow-visible">
                  <defs>
                    <linearGradient id="lhWeightArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#4F46E5" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <line x1="35" y1="25" x2="35" y2="145" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line x1="35" y1="145" x2="375" y2="145" stroke="#CBD5E1" strokeWidth="1.5" />
                  <polygon points={areaPoints} fill="url(#lhWeightArea)" />
                  <polyline fill="none" stroke="#4F46E5" strokeWidth="3" points={polylinePoints} />
                  {linePoints.map((pt) => (
                    <g key={pt.label}>
                      <circle cx={pt.x} cy={pt.y} r="4.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
                      <text x={pt.x} y={pt.y - 10} textAnchor="middle" className="fill-slate-900 text-[9px] font-bold">{pt.value}</text>
                      <text x={pt.x} y="162" textAnchor="middle" className="fill-slate-500 text-[9px] font-semibold">{pt.label}</text>
                    </g>
                  ))}
                </svg>

                <form onSubmit={handleAddWeight} className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    min="20"
                    max="200"
                    value={weightInput}
                    onChange={(e) => setWeightInput(e.target.value)}
                    placeholder="Log weight (kg)"
                    className="flex-1 min-w-[140px] rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 focus:bg-white focus:border-[#4F46E5] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-md bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider px-4 py-2 transition-colors"
                  >
                    Log Weight
                  </button>
                  {weightError && <p className="w-full text-[11px] font-semibold text-[#C8102E]">{weightError}</p>}
                </form>
              </div>

              <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#059669] p-6">
                <h2 className="text-sm font-black uppercase tracking-[0.14em] text-slate-900 mb-1">Skill &amp; Conditioning Split</h2>
                <p className="text-xs text-slate-500 mb-4">Stamina, Power, Speed &amp; Defense</p>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <svg viewBox="0 0 120 120" className="w-36 h-36 -rotate-90 shrink-0">
                    <circle cx="60" cy="60" r="42" fill="none" stroke="#E2E8F0" strokeWidth="16" />
                    {skillSegments.map((seg) => (
                      <circle
                        key={seg.label}
                        cx="60"
                        cy="60"
                        r="42"
                        fill="none"
                        stroke={seg.color}
                        strokeWidth="16"
                        strokeDasharray={`${seg.length} ${C}`}
                        strokeDashoffset={seg.offset}
                      />
                    ))}
                  </svg>
                  <div className="space-y-2 text-xs w-full">
                    {SKILL_BREAKDOWN.map((s) => (
                      <div key={s.label} className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                        <span className="inline-flex items-center gap-2 font-bold text-slate-800">
                          <span className="w-3 h-3 rounded-xs" style={{ backgroundColor: s.color }} />
                          {s.label}
                        </span>
                        <span className="font-black text-slate-900 tabular-nums">{s.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ATTENDANCE CALENDAR, FEES & RENEWAL HISTORY */}
        {activeTab === 'attendance' && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            <div className="xl:col-span-2 bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <h2 className="text-base font-black uppercase tracking-tight text-slate-900">
                  Attendance Calendar &bull; {monthLabel}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-black uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 text-slate-800"><span className="w-2.5 h-2.5 rounded-xs bg-slate-800" />Present</span>
                  <span className="inline-flex items-center gap-1.5 text-[#C8102E]"><span className="w-2.5 h-2.5 rounded-xs bg-[#C8102E]" />Absent</span>
                  <span className="inline-flex items-center gap-1.5 text-rose-800"><span className="w-2.5 h-2.5 rounded-xs bg-rose-200 border border-rose-400" />Club Holiday</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-600"><span className="w-2.5 h-2.5 rounded-xs bg-slate-200 border border-slate-400" />Public Holiday</span>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-[10px] font-black uppercase tracking-wider text-slate-500 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d}>{d}</div>)}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {calendarCells.map((day, idx) => {
                  if (!day) return <div key={`empty-${idx}`} />;
                  const mm = String(month + 1).padStart(2, '0');
                  const dd = String(day).padStart(2, '0');
                  const iso = `${year}-${mm}-${dd}`;
                  const status = PUBLIC_HOLIDAYS_MMDD.has(`${mm}-${dd}`) ? 'public_holiday' : attendanceMap[iso] || null;
                  const isToday = iso === todayIso;

                  let cellClass = 'bg-slate-50 text-slate-600 border border-slate-200';
                  if (status === 'present') cellClass = 'bg-slate-800 text-white border border-slate-800';
                  else if (status === 'absent') cellClass = 'bg-[#C8102E] text-white border border-[#C8102E]';
                  else if (status === 'club_holiday') cellClass = 'bg-rose-100 text-rose-900 border border-rose-300';
                  else if (status === 'public_holiday') cellClass = 'bg-slate-200 text-slate-800 border border-slate-300';

                  return (
                    <div
                      key={iso}
                      className={`h-10 rounded-md flex items-center justify-center text-xs font-black tabular-nums ${cellClass} ${
                        isToday ? 'ring-2 ring-[#C8102E] ring-offset-1' : ''
                      }`}
                    >
                      {day}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-slate-700 p-6 h-fit space-y-5">
              <div>
                <h2 className="text-base font-black uppercase tracking-tight text-slate-900">Fee Status</h2>
                <div className={`mt-3 rounded-md border p-4 ${
                  user.feeVerified ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
                }`}>
                  <p className={`text-xs font-black uppercase tracking-wider ${
                    user.feeVerified ? 'text-emerald-900' : 'text-[#C8102E]'
                  }`}>
                    {user.feeVerified ? 'Verified Paid' : 'Fees Pending Coach Verification'}
                  </p>
                  <p className="text-xs mt-1 text-slate-700">Show your receipt to Coach Pravin Gohil to update this badge.</p>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">One-time Entry</dt>
                    <dd className="font-black text-slate-900">₹500</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Monthly Fee</dt>
                    <dd className="font-black text-slate-900">₹1,000</dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h3 className="text-xs font-black uppercase tracking-[0.12em] text-slate-900">Fee Receipt History</h3>
                <div className="space-y-2">
                  {feeHistory.map((row) => (
                    <div key={row.id} className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-bold text-slate-900 truncate">{row.period} &bull; {row.amount}</p>
                        <p className="text-[10px] text-slate-500 truncate">Ref: {row.receipt}</p>
                      </div>
                      <span className="text-[10px] font-black uppercase text-slate-700 shrink-0">{row.status}</span>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddReceipt} className="space-y-2">
                  <input
                    type="text"
                    value={receiptPeriod}
                    onChange={(e) => setReceiptPeriod(e.target.value)}
                    placeholder="Month (e.g. Jan 2027)"
                    className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={receiptRef}
                      onChange={(e) => setReceiptRef(e.target.value)}
                      placeholder="Receipt # / UPI ref"
                      className="flex-1 rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs"
                    />
                    <button
                      type="submit"
                      className="rounded-md bg-[#C8102E] hover:bg-[#9E0B22] text-white text-[11px] font-black uppercase px-3 py-1.5"
                    >
                      Add
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* PROFILE PAGE & PRINTABLE ID CARD */}
        {activeTab === 'profile' && (
          <ProfilePage
            user={user}
            weightClassBadge={weightClassBadge}
            onSaved={() => setProfileVersion((v) => v + 1)}
          />
        )}

        {/* ATHLETE FORM */}
        {activeTab === 'entry' && (
          <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-6 sm:p-8 print:hidden">
            <BoxerEntryForm user={user} onSaved={() => setProfileVersion((v) => v + 1)} />
          </div>
        )}

        {/* ROUND TIMER */}
        {activeTab === 'timer' && <TimerPage embedded />}

        {/* CLUB CHAT */}
        {activeTab === 'chat' && (
          <ChatPage user={user} embedded onBack={() => setActiveTab('overview')} />
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-white/95 text-slate-700 border-t-2 border-[#C8102E] py-5 px-4 sm:px-6 lg:px-10 mt-8 print:hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <p className="font-semibold uppercase tracking-[0.12em]">
            &copy; 2026 Lion Heart Boxing Club &bull; Coach <strong className="text-[#C8102E]">Pravin Gohil</strong>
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
};

export default BoxerDashboard;