import React, { useState } from 'react';
import { useData } from '../../context/DataContext';

export const CoachDashboard = () => {
  const { boxers, attendance, notices, addNotice, deleteNotice } = useData();
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeDesc, setNoticeDesc] = useState('');

  const lowAttendanceBoxers = boxers.filter(b => b.attendancePct < 60);

  const handleCreateNotice = (e) => {
    e.preventDefault();
    if (!noticeTitle) return;
    addNotice({ title: noticeTitle, description: noticeDesc, date: new Date().toISOString().split('T')[0], priority: 'high' });
    setNoticeTitle('');
    setNoticeDesc('');
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-blue-950 text-white rounded-2xl p-6 flex justify-between items-center shadow-lg">
          <div>
            <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">HEAD COACH CONSOLE</span>
            <h1 className="text-2xl font-black mt-1">Coach Pravin Gohil</h1>
          </div>
          <div className="text-right">
            <span className="block text-2xl font-black text-amber-400">{boxers.length}</span>
            <span className="text-xs text-slate-300">Active Roster</span>
          </div>
        </div>

        {/* Low Attendance Warning Panel */}
        {lowAttendanceBoxers.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
            <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-2">⚠️ Attendance Alerts (&lt; 60%)</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {lowAttendanceBoxers.map(b => (
                <div key={b.id} className="bg-white p-3 rounded-xl border border-amber-200 flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-slate-800 block">{b.name} ({b.batch})</span>
                    <span className="text-rose-600 font-semibold">{b.attendancePct}% Attendance Record</span>
                  </div>
                  <button className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold rounded-lg transition">
                    Warn Parent
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Active Boxers Roster */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 border-b pb-3 mb-4 text-sm uppercase">Boxer Roster & Batch Distribution</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase">
                  <tr>
                    <th className="p-2.5">Name</th>
                    <th className="p-2.5">Batch</th>
                    <th className="p-2.5">Weight</th>
                    <th className="p-2.5">Attendance</th>
                    <th className="p-2.5">Fee Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {boxers.map(b => (
                    <tr key={b.id}>
                      <td className="p-2.5 font-bold text-slate-800">{b.name}</td>
                      <td className="p-2.5 text-slate-600">{b.batch}</td>
                      <td className="p-2.5 font-mono">{b.weight} kg</td>
                      <td className="p-2.5">
                        <span className={`font-bold ${b.attendancePct < 60 ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {b.attendancePct}%
                        </span>
                      </td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${b.feeStatus === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                          {b.feeStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Notice Publisher */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 border-b pb-3 mb-4 text-sm uppercase">Broadcast Notice</h3>
            <form onSubmit={handleCreateNotice} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Notice Title</label>
                <input required type="text" value={noticeTitle} onChange={e => setNoticeTitle(e.target.value)} placeholder="E.g., Sparring Shoes Required" className="w-full border rounded-lg p-2 text-xs" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">Details</label>
                <textarea required rows="3" value={noticeDesc} onChange={e => setNoticeDesc(e.target.value)} placeholder="Full notice body..." className="w-full border rounded-lg p-2 text-xs" />
              </div>
              <button type="submit" className="w-full py-2 bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs rounded-lg transition">
                Publish Announcement
              </button>
            </form>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 mb-2">Active Notices</h4>
              <div className="space-y-2">
                {notices.map(n => (
                  <div key={n.id} className="p-2 bg-slate-50 border rounded-lg flex justify-between items-center text-xs">
                    <span className="truncate pr-2 text-slate-800">{n.title}</span>
                    <button onClick={() => deleteNotice(n.id)} className="text-rose-600 font-bold hover:underline text-[10px]">Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};