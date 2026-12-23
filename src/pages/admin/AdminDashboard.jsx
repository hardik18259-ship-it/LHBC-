import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { AppLayout } from '../../components/layout/AppLayout';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { boxers, feeRecords, updateFeeStatus } = useData();
  const [activeTab, setActiveTab] = useState('fees');

  const sidebarNav = [
    { id: 'fees', label: 'Financial Audit', icon: '💳', onClick: () => setActiveTab('fees') },
    { id: 'users', label: 'System Members', icon: '👥', onClick: () => setActiveTab('users') },
  ];

  return (
    <AppLayout roleTitle="System Admin" navLinks={sidebarNav}>
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-l-8 border-red-600 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="px-3 py-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded-md">
              ADMINISTRATIVE CONTROL
            </span>
            <h1 className="text-3xl font-black tracking-tight mt-2">{user?.name || 'System Admin'}</h1>
            <p className="text-xs text-slate-300 mt-1">Club Dues Verification & Account Audits</p>
          </div>

          <div className="hidden md:flex bg-slate-800 p-1.5 rounded-2xl border border-slate-700 gap-1">
            <button
              onClick={() => setActiveTab('fees')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition ${
                activeTab === 'fees' ? 'bg-red-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Fee Audit
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition ${
                activeTab === 'users' ? 'bg-red-600 text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              Members
            </button>
          </div>
        </div>

        {/* TAB 1: FEES */}
        {activeTab === 'fees' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-black text-slate-900 text-base uppercase border-b pb-3">Monthly Membership Dues</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-200 uppercase font-black">
                  <tr>
                    <th className="p-3">Boxer</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Due Date</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {feeRecords.map((f) => {
                    const boxer = boxers.find((b) => b.id === f.boxerId) || { name: 'Boxer ' + f.boxerId };
                    return (
                      <tr key={f.id}>
                        <td className="p-3 font-bold text-slate-900">{boxer.name}</td>
                        <td className="p-3 font-extrabold">₹{f.amount}</td>
                        <td className="p-3 text-slate-500">{f.dueDate}</td>
                        <td className="p-3">
                          <span
                            className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase ${
                              f.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {f.status}
                          </span>
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => updateFeeStatus(f.id, f.status === 'Paid' ? 'Unpaid' : 'Paid')}
                            className="font-black text-red-600 hover:text-red-700 underline text-xs"
                          >
                            Toggle
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: MEMBERS */}
        {activeTab === 'users' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-black text-slate-900 text-base uppercase border-b pb-3">Registered Accounts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {boxers.map((b) => (
                <div key={b.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl">
                  <p className="font-black text-slate-900 text-sm">{b.name}</p>
                  <p className="text-xs text-slate-500">Boxer • Batch A</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};