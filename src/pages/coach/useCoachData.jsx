import { useState, useMemo } from 'react';
import { STORAGE_KEYS, readJson, writeJson, toIsoDate, getWeightClassBadge } from './coachHelpers.jsx';

export function useCoachData(showNotice) {
  const [profiles, setProfiles] = useState(() => readJson(STORAGE_KEYS.PROFILES, {}));
  const [attendanceAll, setAttendanceAll] = useState(() => readJson(STORAGE_KEYS.ATTENDANCE, {}));
  const [feeHistoryAll, setFeeHistoryAll] = useState(() => readJson(STORAGE_KEYS.FEE_HISTORY, {}));
  const [weightLogsAll] = useState(() => readJson(STORAGE_KEYS.WEIGHT_LOGS, {}));
  const [notices, setNotices] = useState(() => readJson(STORAGE_KEYS.NOTICES, []));
  const [events, setEvents] = useState(() => readJson(STORAGE_KEYS.EVENTS, []));
  const [broadcasts, setBroadcasts] = useState(() => readJson(STORAGE_KEYS.BROADCASTS, []));

  const [selectedDate, setSelectedDate] = useState(() => toIsoDate(new Date()));
  const [reportMonth, setReportMonth] = useState(() => toIsoDate(new Date()).slice(0, 7));

  const athleteList = useMemo(
    () =>
      Object.entries(profiles).map(([emailKey, data]) => {
        const logs = Array.isArray(weightLogsAll[emailKey]) ? weightLogsAll[emailKey] : [];
        const latestWeight = data.weight ?? logs[logs.length - 1]?.value ?? null;
        return {
          emailKey,
          name: data.fullName || data.name || emailKey,
          age: data.age || '—',
          batch: data.batch || 'Unassigned',
          phone: data.phone || '—',
          guardianName: data.guardianName || '—',
          guardianPhone: data.guardianPhone || '—',
          lhbcId: data.lhbcId || 'Not Assigned Yet',
          bloodGroup: data.bloodGroup || '—',
          weight: latestWeight,
          weightClass: getWeightClassBadge(latestWeight),
          coachVerified: Boolean(data.coachVerified),
          feeVerified: Boolean(data.feeVerified),
        };
      }),
    [profiles, weightLogsAll]
  );

  const lowAttendanceList = useMemo(
    () =>
      athleteList
        .map((a) => {
          const userMap = attendanceAll[a.emailKey] || {};
          let present = 0;
          let absent = 0;
          Object.entries(userMap).forEach(([dateKey, status]) => {
            if (!dateKey.startsWith(reportMonth)) return;
            if (status === 'present') present += 1;
            else if (status === 'absent') absent += 1;
          });
          const total = present + absent;
          const pct = total > 0 ? Math.round((present / total) * 100) : null;
          return { ...a, present, absent, total, pct };
        })
        .filter((a) => a.total > 0 && a.pct < 70)
        .sort((x, y) => x.pct - y.pct),
    [athleteList, attendanceAll, reportMonth]
  );

  const persistProfiles = (next) => {
    setProfiles(next);
    writeJson(STORAGE_KEYS.PROFILES, next);
  };

  const toggleCoachVerified = (emailKey) => {
    const current = profiles[emailKey] || {};
    const nextVal = !current.coachVerified;
    persistProfiles({
      ...profiles,
      [emailKey]: { ...current, coachVerified: nextVal, updatedAt: new Date().toISOString() },
    });
    showNotice(nextVal ? 'Profile verified — ID card unlocked.' : 'Profile verification removed.');
  };

  const toggleFeeVerified = (emailKey) => {
    const current = profiles[emailKey] || {};
    const nextVal = !current.feeVerified;
    persistProfiles({
      ...profiles,
      [emailKey]: { ...current, feeVerified: nextVal, updatedAt: new Date().toISOString() },
    });
    showNotice(nextVal ? 'Fee status marked Verified.' : 'Fee status marked Pending.');
  };

  const assignLhbcId = (emailKey, rawId) => {
    const clean = String(rawId || '').trim().toUpperCase();
    if (!clean) return;
    const current = profiles[emailKey] || {};
    persistProfiles({
      ...profiles,
      [emailKey]: { ...current, lhbcId: clean, updatedAt: new Date().toISOString() },
    });
    showNotice(`Assigned ID ${clean}.`);
  };

  const markAttendance = (emailKey, status) => {
    const nextAll = {
      ...attendanceAll,
      [emailKey]: { ...(attendanceAll[emailKey] || {}), [selectedDate]: status },
    };
    setAttendanceAll(nextAll);
    writeJson(STORAGE_KEYS.ATTENDANCE, nextAll);
    showNotice(`Marked ${status.replace('_', ' ')} for ${selectedDate}.`);
  };

  const updateFeeReceiptStatus = (emailKey, receiptId, nextStatus) => {
    const rows = Array.isArray(feeHistoryAll[emailKey]) ? feeHistoryAll[emailKey] : [];
    const nextAll = {
      ...feeHistoryAll,
      [emailKey]: rows.map((r) => (r.id === receiptId ? { ...r, status: nextStatus } : r)),
    };
    setFeeHistoryAll(nextAll);
    writeJson(STORAGE_KEYS.FEE_HISTORY, nextAll);
    showNotice(`Receipt marked ${nextStatus}.`);
  };

  const addNotice = (draft) => {
    const next = [
      {
        id: `ntc-${Date.now()}`,
        ...draft,
        title: draft.title.trim(),
        body: draft.body.trim(),
        createdAt: new Date().toISOString(),
      },
      ...notices,
    ];
    setNotices(next);
    writeJson(STORAGE_KEYS.NOTICES, next);
    showNotice('Notice published.');
  };

  const togglePinNotice = (id) => {
    const next = notices.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n));
    setNotices(next);
    writeJson(STORAGE_KEYS.NOTICES, next);
  };

  const deleteNotice = (id) => {
    const next = notices.filter((n) => n.id !== id);
    setNotices(next);
    writeJson(STORAGE_KEYS.NOTICES, next);
    showNotice('Notice removed.');
  };

  const addEvent = (draft) => {
    const next = [
      {
        id: `evt-${Date.now()}`,
        ...draft,
        title: draft.title.trim(),
        venue: draft.venue.trim() || 'Lion Heart Boxing Club',
        createdAt: new Date().toISOString(),
      },
      ...events,
    ].sort((a, b) => a.date.localeCompare(b.date));
    setEvents(next);
    writeJson(STORAGE_KEYS.EVENTS, next);
    showNotice('Event added.');
  };

  const deleteEvent = (id) => {
    const next = events.filter((ev) => ev.id !== id);
    setEvents(next);
    writeJson(STORAGE_KEYS.EVENTS, next);
    showNotice('Event removed.');
  };

  const sendBroadcast = ({ audience, message }) => {
    const next = [
      {
        id: `bc-${Date.now()}`,
        audience,
        message: message.trim(),
        sentBy: 'Coach Pravin Gohil',
        sentAt: new Date().toISOString(),
      },
      ...broadcasts,
    ];
    setBroadcasts(next);
    writeJson(STORAGE_KEYS.BROADCASTS, next);
    showNotice(`Broadcast sent to ${audience}.`);
  };

  return {
    athleteList,
    attendanceAll,
    feeHistoryAll,
    notices,
    events,
    broadcasts,
    lowAttendanceList,
    selectedDate,
    setSelectedDate,
    reportMonth,
    setReportMonth,
    toggleCoachVerified,
    toggleFeeVerified,
    assignLhbcId,
    markAttendance,
    updateFeeReceiptStatus,
    addNotice,
    togglePinNotice,
    deleteNotice,
    addEvent,
    deleteEvent,
    sendBroadcast,
  };
}