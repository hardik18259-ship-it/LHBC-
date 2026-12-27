export const STORAGE_KEYS = {
  SESSION: 'lionheart_auth_user',
  PROFILES: 'lh_boxer_profiles',
  ATTENDANCE: 'lh_boxer_attendance_records',
  FEE_HISTORY: 'lh_boxer_fee_history',
  WEIGHT_LOGS: 'lh_boxer_weight_logs',
  NOTICES: 'lh_club_notices',
  EVENTS: 'lh_club_events',
  BROADCASTS: 'lh_club_broadcasts',
};

export const ALLOWED_COACH_EMAIL = 'pravin@gmail.com';

export const CLUB_STANDARDS_ITEMS = [
  'COACH COMMAND DESK',
  'HEAD COACH: PRAVIN GOHIL',
  'MONDAY – FRIDAY BATCHES',
  'ATTENDANCE MARKED BY COACH ONLY',
  'ID & FEE VERIFICATION CONTROL',
  '30+ YEARS IN BOXING',
  '20+ YEARS COACHING EXPERIENCE',
];

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'athletes', label: 'Roster & Verify' },
  { id: 'attendance', label: 'Mark Attendance' },
  { id: 'watchlist', label: 'Low Attendance (<70%)' },
  { id: 'fees', label: 'Fee Desk & Excel' },
  { id: 'notices', label: 'Notice Board' },
  { id: 'events', label: 'Events & Tournaments' },
  { id: 'broadcast', label: 'Broadcast Message' },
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

export function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event('lh_storage_updated'));
}

export function toIsoDate(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getWeightClassBadge(weightKg) {
  const numeric = Number(weightKg);
  if (!Number.isFinite(numeric) || numeric <= 0) return 'Unassigned Class';
  return (
    WEIGHT_CLASSES.find((d) => numeric <= d.max) || WEIGHT_CLASSES[WEIGHT_CLASSES.length - 1]
  ).label;
}

function parseAmount(raw) {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  const num = parseFloat(String(raw ?? '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function csvCell(val) {
  return `"${String(val ?? '').replace(/"/g, '""')}"`;
}

export function exportMonthlyFeesExcel({ monthValue, athleteList, feeHistoryAll }) {
  const [yearStr, monthStr] = monthValue.split('-');
  const monthDate = new Date(Number(yearStr), Number(monthStr) - 1, 1);
  const monthLabel = monthDate.toLocaleString('en-IN', { month: 'long', year: 'numeric' });
  const shortMonth = monthDate.toLocaleString('en-IN', { month: 'short' }).toLowerCase();

  const rows = [];
  let grandTotal = 0;
  let verifiedTotal = 0;
  let pendingTotal = 0;

  athleteList.forEach((a, idx) => {
    const history = Array.isArray(feeHistoryAll[a.emailKey]) ? feeHistoryAll[a.emailKey] : [];
    const monthReceipts = history.filter((r) => {
      const dateStr = String(r.date || r.createdAt || '');
      const periodStr = String(r.period || '').toLowerCase();
      return (
        dateStr.startsWith(monthValue) ||
        (periodStr.includes(shortMonth) && periodStr.includes(yearStr))
      );
    });

    if (monthReceipts.length === 0) {
      rows.push([
        idx + 1,
        a.lhbcId,
        a.name,
        a.batch,
        monthLabel,
        'No Receipt',
        0,
        a.feeVerified ? 'Verified' : 'Pending',
      ]);
      return;
    }

    monthReceipts.forEach((r) => {
      const amt = parseAmount(r.amount);
      const status = r.status || (a.feeVerified ? 'Verified' : 'Pending');
      grandTotal += amt;
      if (status.toLowerCase() === 'verified') verifiedTotal += amt;
      else pendingTotal += amt;

      rows.push([
        idx + 1,
        a.lhbcId,
        a.name,
        a.batch,
        r.period || monthLabel,
        r.receipt || '—',
        amt,
        status,
      ]);
    });
  });

  const header = [
    'Sr No',
    'LHBC ID',
    'Athlete Name',
    'Batch',
    'Period',
    'Receipt Ref',
    'Fee Amount (INR)',
    'Status',
  ];
  const summary = [
    [],
    ['', '', '', '', '', 'VERIFIED TOTAL', verifiedTotal, ''],
    ['', '', '', '', '', 'PENDING TOTAL', pendingTotal, ''],
    ['', '', '', '', '', 'GRAND TOTAL', grandTotal, ''],
  ];

  const csv = [header, ...rows, ...summary].map((row) => row.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `LHBC_Monthly_Fees_${monthValue}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}