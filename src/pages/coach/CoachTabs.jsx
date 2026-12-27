import React, { useMemo, useState } from 'react';
import { exportMonthlyFeesExcel, toIsoDate } from './coachHelpers.jsx';

export function CoachTabs({ activeTab, data, onNavigateTab, onNotice, onCopyWhatsApp }) {
  const {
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
  } = data;

  const [batchFilter, setBatchFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [idDrafts, setIdDrafts] = useState({});
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    body: '',
    priority: 'General',
    pinned: false,
  });
  const [eventForm, setEventForm] = useState({
    title: '',
    date: toIsoDate(new Date()),
    venue: '',
    reportingTime: '',
    eligibility: '',
  });
  const [broadcastForm, setBroadcastForm] = useState({ audience: 'All Boxers', message: '' });

  const filteredAthletes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return athleteList.filter((a) => {
      const okBatch = batchFilter === 'all' || a.batch.toLowerCase().includes(batchFilter);
      const okQuery =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.emailKey.toLowerCase().includes(q) ||
        a.lhbcId.toLowerCase().includes(q);
      return okBatch && okQuery;
    });
  }, [athleteList, batchFilter, searchQuery]);

  if (activeTab === 'overview') {
    const verified = athleteList.filter((a) => a.coachVerified).length;
    const pendingFees = athleteList.filter((a) => !a.feeVerified).length;
    const presentToday = athleteList.filter(
      (a) => attendanceAll[a.emailKey]?.[selectedDate] === 'present'
    ).length;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-5">
            <p className="text-[10px] font-black uppercase text-slate-500">Total Athletes</p>
            <p className="mt-2 text-3xl font-black tabular-nums">{athleteList.length}</p>
            <p className="mt-1 text-xs text-slate-600">{verified} verified profiles</p>
          </div>
          <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#F59E0B] p-5">
            <p className="text-[10px] font-black uppercase text-slate-500">Pending ID Verify</p>
            <p className="mt-2 text-3xl font-black tabular-nums">{athleteList.length - verified}</p>
            <p className="mt-1 text-xs text-slate-600">Unlocks CR80 print/PDF</p>
          </div>
          <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#059669] p-5">
            <p className="text-[10px] font-black uppercase text-slate-500">Present ({selectedDate})</p>
            <p className="mt-2 text-3xl font-black tabular-nums">{presentToday}</p>
            <p className="mt-1 text-xs text-slate-600">Marked present</p>
          </div>
          <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#4F46E5] p-5">
            <p className="text-[10px] font-black uppercase text-slate-500">Pending Fees</p>
            <p className="mt-2 text-3xl font-black tabular-nums">{pendingFees}</p>
            <p className="mt-1 text-xs text-slate-600">Athletes awaiting check</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigateTab('watchlist')}
            className="text-left bg-white/95 rounded-md border border-slate-200 border-l-4 border-l-[#C8102E] p-4 hover:bg-rose-50/40"
          >
            <p className="text-[10px] font-black uppercase text-[#C8102E]">
              Low Attendance (&lt;70%)
            </p>
            <p className="mt-1 text-xl font-black">{lowAttendanceList.length} Athletes</p>
            <p className="text-xs text-slate-500">In {reportMonth} &rarr;</p>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('notices')}
            className="text-left bg-white/95 rounded-md border border-slate-200 border-l-4 border-l-[#0B1528] p-4 hover:bg-slate-50"
          >
            <p className="text-[10px] font-black uppercase text-slate-600">Active Notices</p>
            <p className="mt-1 text-xl font-black">{notices.length} Published</p>
            <p className="text-xs text-slate-500">Manage board &rarr;</p>
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('events')}
            className="text-left bg-white/95 rounded-md border border-slate-200 border-l-4 border-l-[#F59E0B] p-4 hover:bg-amber-50/40"
          >
            <p className="text-[10px] font-black uppercase text-amber-700">Upcoming Events</p>
            <p className="mt-1 text-xl font-black">{events.length} Scheduled</p>
            <p className="text-xs text-slate-500">View tournaments &rarr;</p>
          </button>
        </div>
      </div>
    );
  }

  if (activeTab === 'athletes') {
    return (
      <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-6 space-y-4">
        <div className="flex flex-wrap gap-3">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, email, or LHBC ID..."
            className="flex-1 min-w-[200px] rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs"
          />
          <select
            value={batchFilter}
            onChange={(e) => setBatchFilter(e.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold"
          >
            <option value="all">All Batches</option>
            <option value="batch 1">Batch 1</option>
            <option value="batch 2">Batch 2</option>
          </select>
        </div>
        {filteredAthletes.length === 0 ? (
          <p className="text-sm text-slate-500 py-8 text-center">No boxer profiles found.</p>
        ) : (
          <div className="space-y-3">
            {filteredAthletes.map((a) => (
              <div
                key={a.emailKey}
                className="rounded-md border border-slate-200 bg-slate-50 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-black uppercase">{a.name}</p>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-200">
                      {a.weightClass}
                    </span>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-white border border-slate-300">
                      ID: {a.lhbcId}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    {a.batch} &bull; Age {a.age} &bull; BG {a.bloodGroup} &bull; Guardian:{' '}
                    {a.guardianName} ({a.guardianPhone})
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={idDrafts[a.emailKey] || ''}
                    onChange={(e) => setIdDrafts((p) => ({ ...p, [a.emailKey]: e.target.value }))}
                    placeholder="LHBC-001"
                    className="w-28 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold uppercase"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      data.assignLhbcId(a.emailKey, idDrafts[a.emailKey]);
                      setIdDrafts((p) => ({ ...p, [a.emailKey]: '' }));
                    }}
                    className="rounded-md bg-[#0B1528] text-[#F59E0B] text-[10px] font-black uppercase px-3 py-2"
                  >
                    Set ID
                  </button>
                  <button
                    type="button"
                    onClick={() => data.toggleCoachVerified(a.emailKey)}
                    className={`rounded-md text-[10px] font-black uppercase px-3 py-2 border ${
                      a.coachVerified
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {a.coachVerified ? 'ID Verified' : 'Verify ID'}
                  </button>
                  <button
                    type="button"
                    onClick={() => data.toggleFeeVerified(a.emailKey)}
                    className={`rounded-md text-[10px] font-black uppercase px-3 py-2 border ${
                      a.feeVerified
                        ? 'bg-indigo-600 text-white border-indigo-700'
                        : 'bg-white text-[#C8102E] border-[#C8102E]/40'
                    }`}
                  >
                    {a.feeVerified ? 'Fee Verified' : 'Verify Fee'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'attendance') {
    return (
      <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-black uppercase tracking-[0.14em]">Daily Roll Call</h2>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold"
          />
        </div>
        <div className="space-y-2.5">
          {athleteList.map((a) => {
            const status = attendanceAll[a.emailKey]?.[selectedDate] || '';
            return (
              <div
                key={a.emailKey}
                className="rounded-md border border-slate-200 bg-slate-50 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-black uppercase">{a.name}</p>
                  <p className="text-[11px] text-slate-500">{a.batch}</p>
                </div>
                <div className="flex gap-2">
                  {[
                    { id: 'present', label: 'Present', cls: 'bg-slate-900 text-white' },
                    { id: 'absent', label: 'Absent', cls: 'bg-[#C8102E] text-white' },
                    { id: 'club_holiday', label: 'Holiday', cls: 'bg-rose-200 text-rose-900' },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => data.markAttendance(a.emailKey, b.id)}
                      className={`rounded-md px-3 py-1.5 text-[10px] font-black uppercase border ${
                        status === b.id ? `${b.cls} border-transparent` : 'bg-white border-slate-300'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (activeTab === 'watchlist') {
    return (
      <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-black uppercase tracking-[0.14em]">
              Members Below 70% Attendance
            </h2>
            <p className="text-xs text-slate-500">Club holidays excluded.</p>
          </div>
          <input
            type="month"
            value={reportMonth}
            onChange={(e) => setReportMonth(e.target.value)}
            className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold"
          />
        </div>
        {lowAttendanceList.length === 0 ? (
          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md py-6 text-center font-semibold">
            All tracked athletes are at 70% or above for {reportMonth}.
          </p>
        ) : (
          <div className="space-y-2.5">
            {lowAttendanceList.map((a) => (
              <div
                key={a.emailKey}
                className="rounded-md border border-rose-200 bg-rose-50/60 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-black uppercase">
                    {a.name} <span className="ml-2 text-[#C8102E]">{a.pct}%</span>
                  </p>
                  <p className="text-[11px] text-slate-600">
                    {a.batch} &bull; {a.present}/{a.total} present ({a.absent} absent) &bull; Guardian:{' '}
                    {a.guardianName}
                  </p>
                </div>
                {a.guardianPhone !== '—' && (
                  <a
                    href={`tel:${a.guardianPhone}`}
                    className="rounded-md bg-[#0B1528] text-[#F59E0B] text-[10px] font-black uppercase px-3 py-2"
                  >
                    Call {a.guardianPhone}
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'fees') {
    return (
      <div className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#4F46E5] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-black uppercase tracking-[0.14em]">
            Fee Desk &amp; Monthly Excel
          </h2>
          <div className="flex gap-2">
            <input
              type="month"
              value={reportMonth}
              onChange={(e) => setReportMonth(e.target.value)}
              className="rounded-md border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold"
            />
            <button
              type="button"
              onClick={() => {
                exportMonthlyFeesExcel({ monthValue: reportMonth, athleteList, feeHistoryAll });
                onNotice(`Exported LHBC_Monthly_Fees_${reportMonth}.csv`);
              }}
              className="rounded-md bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black uppercase px-3.5 py-2"
            >
              Export Excel (.csv)
            </button>
          </div>
        </div>
        <div className="space-y-4">
          {athleteList.map((a) => {
            const rows = Array.isArray(feeHistoryAll[a.emailKey]) ? feeHistoryAll[a.emailKey] : [];
            return (
              <div
                key={a.emailKey}
                className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-black uppercase">{a.name}</p>
                  <button
                    type="button"
                    onClick={() => data.toggleFeeVerified(a.emailKey)}
                    className={`rounded-md px-3 py-1 text-[10px] font-black uppercase border ${
                      a.feeVerified
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-white text-[#C8102E] border-[#C8102E]/40'
                    }`}
                  >
                    {a.feeVerified ? 'Overall: Verified' : 'Overall: Pending'}
                  </button>
                </div>
                {rows.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-md bg-white border border-slate-200 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span>
                      <strong>{r.period}</strong> &bull; {r.amount} &bull; Ref: {r.receipt}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase">{r.status}</span>
                      {r.status !== 'Verified' && (
                        <button
                          type="button"
                          onClick={() => data.updateFeeReceiptStatus(a.emailKey, r.id, 'Verified')}
                          className="rounded-md bg-emerald-600 text-white text-[10px] font-black uppercase px-2.5 py-1"
                        >
                          Approve
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (activeTab === 'notices') {
    const sorted = [...notices].sort((a, b) => Number(b.pinned) - Number(a.pinned));
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!noticeForm.title.trim() || !noticeForm.body.trim()) return;
            data.addNotice(noticeForm);
            setNoticeForm({ title: '', body: '', priority: 'General', pinned: false });
          }}
          className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#C8102E] p-5 space-y-3 h-fit"
        >
          <h2 className="text-sm font-black uppercase">Post Notice</h2>
          <input
            value={noticeForm.title}
            onChange={(e) => setNoticeForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Title..."
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold"
          />
          <textarea
            rows={4}
            value={noticeForm.body}
            onChange={(e) => setNoticeForm((p) => ({ ...p, body: e.target.value }))}
            placeholder="Details..."
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs"
          />
          <div className="flex items-center justify-between">
            <select
              value={noticeForm.priority}
              onChange={(e) => setNoticeForm((p) => ({ ...p, priority: e.target.value }))}
              className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-bold"
            >
              <option>General</option>
              <option>Urgent</option>
              <option>Timing Change</option>
              <option>Holiday</option>
            </select>
            <label className="inline-flex items-center gap-1.5 text-xs font-bold">
              <input
                type="checkbox"
                checked={noticeForm.pinned}
                onChange={(e) => setNoticeForm((p) => ({ ...p, pinned: e.target.checked }))}
              />{' '}
              Pin
            </label>
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-[#C8102E] text-white text-xs font-black uppercase py-2.5"
          >
            Publish Notice
          </button>
        </form>

        <div className="lg:col-span-2 bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#0B1528] p-5 space-y-3">
          <h2 className="text-sm font-black uppercase">Published Notices</h2>
          {sorted.map((n) => (
            <div key={n.id} className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#0B1528] text-[#F59E0B]">
                    {n.priority}
                  </span>
                  {n.pinned && (
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-rose-100 text-[#C8102E]">
                      Pinned
                    </span>
                  )}
                  <p className="text-xs font-black uppercase">{n.title}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => data.togglePinNotice(n.id)}
                    className="text-[10px] font-black uppercase text-slate-600"
                  >
                    {n.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    type="button"
                    onClick={() => data.deleteNotice(n.id)}
                    className="text-[10px] font-black uppercase text-[#C8102E]"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-700 whitespace-pre-wrap">{n.body}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'events') {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!eventForm.title.trim() || !eventForm.date) return;
            data.addEvent(eventForm);
            setEventForm({
              title: '',
              date: toIsoDate(new Date()),
              venue: '',
              reportingTime: '',
              eligibility: '',
            });
          }}
          className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#F59E0B] p-5 space-y-3 h-fit"
        >
          <h2 className="text-sm font-black uppercase">Add Event / Tournament</h2>
          <input
            value={eventForm.title}
            onChange={(e) => setEventForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Event name..."
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold"
          />
          <input
            type="date"
            value={eventForm.date}
            onChange={(e) => setEventForm((p) => ({ ...p, date: e.target.value }))}
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold"
          />
          <input
            value={eventForm.venue}
            onChange={(e) => setEventForm((p) => ({ ...p, venue: e.target.value }))}
            placeholder="Venue"
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs"
          />
          <input
            value={eventForm.reportingTime}
            onChange={(e) => setEventForm((p) => ({ ...p, reportingTime: e.target.value }))}
            placeholder="Reporting time (e.g. 7:00 AM)"
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs"
          />
          <input
            value={eventForm.eligibility}
            onChange={(e) => setEventForm((p) => ({ ...p, eligibility: e.target.value }))}
            placeholder="Weight class / Age"
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs"
          />
          <button
            type="submit"
            className="w-full rounded-md bg-[#0B1528] text-[#F59E0B] text-xs font-black uppercase py-2.5"
          >
            Add Event
          </button>
        </form>

        <div className="lg:col-span-2 bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#0B1528] p-5 space-y-3">
          <h2 className="text-sm font-black uppercase">Upcoming Schedule</h2>
          {events.map((ev) => (
            <div
              key={ev.id}
              className="rounded-md border border-slate-200 bg-slate-50 p-4 flex items-start justify-between gap-3"
            >
              <div>
                <p className="text-xs font-black uppercase">{ev.title}</p>
                <p className="text-xs text-slate-600">
                  <strong>{ev.date}</strong> {ev.reportingTime ? `• ${ev.reportingTime}` : ''}{' '}
                  &bull; {ev.venue}
                </p>
                {ev.eligibility && (
                  <p className="text-[11px] text-amber-800 font-semibold">
                    Eligibility: {ev.eligibility}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => data.deleteEvent(ev.id)}
                className="text-[10px] font-black uppercase text-[#C8102E]"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!broadcastForm.message.trim()) return;
          data.sendBroadcast(broadcastForm);
          setBroadcastForm((p) => ({ ...p, message: '' }));
        }}
        className="bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#059669] p-5 space-y-3 h-fit"
      >
        <h2 className="text-sm font-black uppercase">Send Message to All</h2>
        <select
          value={broadcastForm.audience}
          onChange={(e) => setBroadcastForm((p) => ({ ...p, audience: e.target.value }))}
          className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold"
        >
          <option>All Boxers</option>
          <option>Batch 1</option>
          <option>Batch 2</option>
          <option>Fee Pending</option>
          <option>Low Attendance (&lt;70%)</option>
        </select>
        <textarea
          rows={5}
          value={broadcastForm.message}
          onChange={(e) => setBroadcastForm((p) => ({ ...p, message: e.target.value }))}
          placeholder="Type message..."
          className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs"
        />
        <button
          type="submit"
          className="w-full rounded-md bg-emerald-600 text-white text-xs font-black uppercase py-2.5"
        >
          Send Broadcast
        </button>
      </form>

      <div className="lg:col-span-2 bg-white/95 rounded-md border border-slate-200 border-t-2 border-t-[#0B1528] p-5 space-y-3">
        <h2 className="text-sm font-black uppercase">Broadcast History</h2>
        {broadcasts.map((bc) => (
          <div key={bc.id} className="rounded-md border border-slate-200 bg-slate-50 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                To: {bc.audience}
              </span>
              <button
                type="button"
                onClick={() => onCopyWhatsApp(bc.message)}
                className="text-[10px] font-black uppercase text-[#0B1528] hover:text-[#C8102E]"
              >
                Copy for WhatsApp
              </button>
            </div>
            <p className="text-xs text-slate-800 whitespace-pre-wrap">{bc.message}</p>
            <p className="text-[10px] text-slate-400">
              {new Date(bc.sentAt).toLocaleString('en-IN')}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}