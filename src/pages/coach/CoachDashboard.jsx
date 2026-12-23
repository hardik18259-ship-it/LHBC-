import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { AppLayout } from '../../components/layout/AppLayout';
import { DivisionBadge } from '../../components/common/DivisionBadge';
import { ChatWindow } from '../../components/chat/ChatWindow';

export const CoachDashboard = () => {
  const { user } = useAuth();
  const { boxers, notices, addNotice, markAttendance } = useData();

  const [activeTab, setActiveTab] = useState('roster');
  const [noticeTitle, setNoticeTitle] = useState('');
  const [noticeDesc, setNoticeDesc] = useState('');
  const [selectedBoxer, setSelectedBoxer] = useState(boxers[0] || null);

  const [chatMessages, setChatMessages] = useState([
    { senderId: 'b1', receiverId: 'c1', text: 'Coach, will tomorrow sparring be in full headgear?', timestamp: new Date().toISOString() },
  ]);

  const handleCreateNotice = (e) => {
    e.preventDefault();
    if (!noticeTitle || !noticeDesc) return;
    addNotice({ id: `n_${Date.now()}`, title: noticeTitle, description: noticeDesc, date: '2026-08-24' });
    setNoticeTitle('');
    setNoticeDesc('');
  };

  const sidebarNav = [
    { id: 'roster', label: 'Boxer Roster', icon: '🥊', active: activeTab === 'roster', onClick: () => setActiveTab('roster') },
    { id: 'attendance', label: 'Attendance Register', icon: '📝', active: activeTab === 'attendance', onClick: () => setActiveTab('attendance') },
    { id: 'notices', label: 'Broadcast Bulletin', icon: '📢', active: activeTab === 'notices', onClick: () => setActiveTab('notices') },
    { id: 'chat', label: 'Fighter Chat', icon: '💬', active: activeTab === 'chat', onClick: () => setActiveTab('chat') },
  ];

  return (
    <AppLayout roleTitle="Head Coach (Pravin Gohil)" navLinks={sidebarNav}>
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Banner */}
        <div className="bg-slate-900/90 border border-blue-900/60 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border-l-8 border-l-red-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="px-3 py-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-md">
              COMMAND CENTER
            </span>
            <h1 className="text-3xl font-black tracking-tight mt-2">{user?.name || 'Pravin Gohil'}</h1>
            <p className="text-xs text-slate-400 mt-1">Batch Management & Fighter Attendance Verification</p>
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

        {/* TAB 1: ROSTER */}
        {activeTab === 'roster' && (
          <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-6">
            <h3 className="font-black text-white text-base uppercase border-b border-blue-900/40 pb-3">Active Athlete Roster</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boxers.map((b) => (
                <div key={b.id} className="bg-slate-950/70 border border-blue-900/40 p-5 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-black text-white text-sm">{b.name}</h4>
                      <p className="text-xs text-slate-400">Batch A • ID #{b.id}</p>
                    </div>
                    <DivisionBadge weight={b.weight || 68} />
                  </div>
                  <p className="text-xs font-bold text-slate-300 pt-2 border-t border-blue-900/30">
                    Weight: {b.weight || 68} kg
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ATTENDANCE */}
        {activeTab === 'attendance' && (
          <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-6">
            <h3 className="font-black text-white text-base uppercase border-b border-blue-900/40 pb-3">Mark Daily Attendance</h3>
            <div className="divide-y divide-blue-900/30">
              {boxers.map((b) => (
                <div key={b.id} className="py-3 flex items-center justify-between">
                  <span className="font-bold text-sm text-white">{b.name}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => markAttendance(b.id, 'Present')}
                      className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-extrabold text-xs rounded-xl hover:bg-emerald-600 hover:text-white transition cursor-pointer"
                    >
                      Present
                    </button>
                    <button
                      onClick={() => markAttendance(b.id, 'Absent')}
                      className="px-3 py-1.5 bg-red-600/20 border border-red-500/40 text-red-400 font-extrabold text-xs rounded-xl hover:bg-red-600 hover:text-white transition cursor-pointer"
                    >
                      Absent
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: NOTICES */}
        {activeTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-4">
              <h3 className="font-black text-white text-base uppercase border-b border-blue-900/40 pb-3">Publish Bulletin</h3>
              <form onSubmit={handleCreateNotice} className="space-y-4">
                <input
                  type="text"
                  placeholder="Title"
                  value={noticeTitle}
                  onChange={(e) => setNoticeTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-blue-900/40 text-white p-3 text-xs rounded-xl focus:border-red-600 outline-none"
                />
                <textarea
                  placeholder="Details..."
                  value={noticeDesc}
                  onChange={(e) => setNoticeDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-blue-900/40 text-white p-3 text-xs rounded-xl focus:border-red-600 outline-none"
                  rows="3"
                />
                <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase py-3 rounded-xl transition cursor-pointer">
                  Post Announcement
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-3">
              <h3 className="font-black text-white text-base uppercase border-b border-blue-900/40 pb-3">Active Bulletins</h3>
              {notices.map((n) => (
                <div key={n.id} className="p-4 bg-slate-950/70 rounded-2xl border border-blue-900/30 space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-extrabold text-sm text-white">{n.title}</h4>
                    <span className="text-[10px] font-black px-2 py-0.5 bg-red-600/20 text-red-400 border border-red-500/30 rounded">{n.date}</span>
                  </div>
                  <p className="text-xs text-slate-400">{n.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CHAT */}
        {activeTab === 'chat' && (
          <div className="bg-slate-900/90 p-6 rounded-3xl border border-blue-900/50 shadow-md space-y-4">
            <div className="flex justify-between items-center border-b border-blue-900/40 pb-3">
              <h3 className="font-black text-white text-base uppercase">Athlete Communications</h3>
              <select
                className="bg-slate-950 border border-blue-900/40 text-white text-xs font-bold p-2 rounded-xl"
                onChange={(e) => setSelectedBoxer(boxers.find((b) => b.id === e.target.value))}
              >
                {boxers.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
            <ChatWindow
              targetUser={selectedBoxer || { id: 'b1', name: 'Aman Sharma' }}
              messages={chatMessages}
              onSendMessage={(msg) => setChatMessages((prev) => [...prev, msg])}
            />
          </div>
        )}
      </div>
    </AppLayout>
  );
};