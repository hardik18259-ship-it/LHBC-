import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { AppLayout } from '../../components/layout/AppLayout';
import { DivisionBadge } from '../../components/common/DivisionBadge';
import { BoxingTimer } from '../../components/timer/BoxingTimer';
import { ChatWindow } from '../../components/chat/ChatWindow';

export const BoxerDashboard = () => {
  const { user } = useAuth();
  const { notices, matches, feeRecords } = useData();
  const [activeTab, setActiveTab] = useState('overview');

  const [messages, setMessages] = useState([
    {
      senderId: 'c1',
      receiverId: user?.id || 'b1',
      text: 'Bring your mouthguard and headgear for tomorrow Batch A sparring session.',
      timestamp: new Date().toISOString(),
    },
  ]);

  const userFee = feeRecords.find((f) => f.boxerId === user?.id) || { status: 'Paid', amount: 1000, dueDate: '2026-09-05' };
  const boxerMatches = matches.filter((m) => m.boxerId === user?.id);

  const sidebarNav = [
    { id: 'overview', label: 'Fighter Overview', icon: '📊', active: activeTab === 'overview', onClick: () => setActiveTab('overview') },
    { id: 'timer', label: 'Sparring Timer', icon: '⏱️', active: activeTab === 'timer', onClick: () => setActiveTab('timer') },
    { id: 'chat', label: 'Message Coach', icon: '💬', active: activeTab === 'chat', onClick: () => setActiveTab('chat') },
  ];

  return (
    <AppLayout roleTitle="Boxer / Athlete" navLinks={sidebarNav}>
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Banner Card */}
        <div className="bg-slate-900/90 border border-blue-900/60 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-l-8 border-l-red-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-red-600 text-white font-black text-[10px] uppercase tracking-widest rounded-md">
                ATHLETE PORTAL
              </span>
              <DivisionBadge weight={user?.weight || 68} />
            </div>
            <h1 className="text-3xl font-black tracking-tight">{user?.name || 'Aman Sharma'}</h1>
            <p className="text-xs text-slate-400 mt-1">Batch A (4:30 PM - 6:00 PM) • Fighter ID: #{user?.id || 'b1'}</p>
          </div>

          <div className="hidden md:flex bg-slate-950/80 p-1.5 rounded-2xl border border-blue-900/40 gap-1">
            {sidebarNav.map((item) => (
              <button
                key={item.id}
                onClick={item.onClick}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition cursor-pointer ${
                  activeTab === item.id ? 'bg-red-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900/90 p-6 rounded-2xl border border-blue-900/50 shadow-md flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase text-slate-400">Attendance</p>
                  <p className="text-3xl font-black text-white mt-1">85%</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-black">
                  ✓
                </div>
              </div>

              <div className="bg-slate-900/90 p-6 rounded-2xl border border-blue-900/50 shadow-md flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase text-slate-400">Fee Status</p>
                  <p className={`text-3xl font-black mt-1 ${userFee.status === 'Paid' ? 'text-emerald-400' : 'text-red-500'}`}>
                    {userFee.status}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-red-600/10 border border-red-500/30 text-red-400 flex items-center justify-center font-black">
                  ₹
                </div>
              </div>

              <div className="bg-slate-900/90 p-6 rounded-2xl border border-blue-900/50 shadow-md flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase text-slate-400">Division</p>
                  <p className="text-2xl font-black text-white mt-1">Welterweight</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-blue-600/10 border border-blue-500/30 text-blue-400 flex items-center justify-center font-black">
                  🥊
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-4">
                <h3 className="font-black text-white text-base uppercase border-b border-blue-900/40 pb-3">Club Announcements</h3>
                <div className="space-y-3">
                  {notices.map((n) => (
                    <div key={n.id} className="p-4 bg-slate-950/70 rounded-2xl border border-blue-900/30 space-y-1">
                      <div className="flex justify-between items-center">
                        <h4 className="font-extrabold text-sm text-white">{n.title}</h4>
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-red-600/20 text-red-400 rounded border border-red-500/30">{n.date}</span>
                      </div>
                      <p className="text-xs text-slate-400">{n.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-4">
                <h3 className="font-black text-white text-base uppercase border-b border-blue-900/40 pb-3">Fight Record</h3>
                {boxerMatches.length === 0 ? (
                  <p className="text-xs text-slate-400 py-8 text-center">No official bouts logged.</p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-950 text-slate-300 uppercase font-black">
                      <tr>
                        <th className="p-3">Opponent</th>
                        <th className="p-3">Tournament</th>
                        <th className="p-3">Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-blue-900/30">
                      {boxerMatches.map((m) => (
                        <tr key={m.id}>
                          <td className="p-3 font-bold text-white">{m.opponent}</td>
                          <td className="p-3 text-slate-400">{m.tournament}</td>
                          <td className="p-3 font-black text-emerald-400">{m.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TIMER */}
        {activeTab === 'timer' && (
          <div className="bg-slate-900/90 border border-blue-900/50 text-white rounded-3xl p-8 shadow-xl flex flex-col items-center">
            <BoxingTimer />
          </div>
        )}

        {/* TAB 3: CHAT */}
        {activeTab === 'chat' && (
          <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md">
            <ChatWindow
              targetUser={{ id: 'c1', name: 'Head Coach Pravin Gohil' }}
              messages={messages}
              onSendMessage={(msg) => setMessages((prev) => [...prev, msg])}
            />
          </div>
        )}
      </div>
    </AppLayout>
  );
};