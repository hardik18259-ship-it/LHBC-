import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { DivisionBadge } from '../../components/common/DivisionBadge';
import { ChatWindow } from '../../components/chat/ChatWindow';
import { BoxingTimer } from '../../components/timer/BoxingTimer';

export const BoxerDashboard = () => {
  const { user } = useAuth();
  const { notices, events, feeRecords, matches } = useData();
  const [chatMessages, setChatMessages] = useState([
    { senderId: 'c1', receiverId: user.id, text: 'Keep up the footwork drills Aman! Match scheduled soon.', timestamp: new Date().toISOString() }
  ]);

  const userFee = feeRecords.find(f => f.boxerId === user.id) || { status: 'Paid', amount: 1000, dueDate: '2026-09-05' };
  const boxerMatches = matches.filter(m => m.boxerId === user.id);

  const handleSendMessage = (msg) => {
    setChatMessages(prev => [...prev, msg]);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Banner */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-lg">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-black">{user.name}</h1>
              <DivisionBadge weight={user.weight || 68} />
            </div>
            <p className="text-xs text-slate-400 mt-1">Batch A (4:30 PM - 6:00 PM) | Athlete ID: {user.id}</p>
          </div>
          <div className="flex items-center gap-4 bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Fee Status</span>
              <span className={`text-xs font-bold ${userFee.status === 'Paid' ? 'text-emerald-400' : 'text-amber-400'}`}>{userFee.status}</span>
            </div>
            <div className="border-l border-slate-700 pl-4">
              <span className="text-[10px] text-slate-400 uppercase block">Attendance</span>
              <span className="text-xs font-bold text-blue-400">85%</span>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* Main Stats & Matches Column */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Recent Notices */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 border-b pb-3 mb-4 text-sm uppercase tracking-wide">Latest Club Notices</h3>
              <div className="space-y-3">
                {notices.map(n => (
                  <div key={n.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-sm text-slate-800">{n.title}</span>
                      <span className="text-[10px] text-slate-400">{n.date}</span>
                    </div>
                    <p className="text-xs text-slate-600">{n.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Boxing Record Table */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-900 border-b pb-3 mb-4 text-sm uppercase tracking-wide">Competitive Match History</h3>
              {boxerMatches.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">No official bouts recorded yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-500 uppercase">
                      <tr>
                        <th className="p-2">Opponent</th>
                        <th className="p-2">Tournament</th>
                        <th className="p-2">Result</th>
                        <th className="p-2">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {boxerMatches.map(m => (
                        <tr key={m.id}>
                          <td className="p-2 font-semibold text-slate-800">{m.opponent}</td>
                          <td className="p-2 text-slate-600">{m.tournament}</td>
                          <td className="p-2 font-bold text-emerald-600">{m.result}</td>
                          <td className="p-2 text-slate-500">{m.score}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Training Timer */}
            <BoxingTimer />
          </div>

          {/* Coach Messaging Window */}
          <div className="space-y-6">
            <ChatWindow 
              targetUser={{ id: 'c1', name: 'Head Coach Pravin Gohil' }}
              messages={chatMessages}
              onSendMessage={handleSendMessage}
            />
          </div>

        </div>
      </div>
    </div>
  );
};