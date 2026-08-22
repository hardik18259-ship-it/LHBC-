import React from 'react';
import { useData } from '../../context/DataContext';

export const AdminDashboard = () => {
  const { boxers, feeRecords } = useData();

  const totalCollected = feeRecords
    .filter(f => f.status === 'Paid')
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingDues = feeRecords
    .filter(f => f.status === 'Unpaid')
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Admin Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg flex justify-between items-center">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">SYSTEM MANAGEMENT</span>
            <h1 className="text-2xl font-black mt-1">Admin Operations Suite</h1>
          </div>
        </div>

        {/* Financial Stat Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Registered Athletes</span>
            <span className="text-3xl font-black text-slate-900">{boxers.length}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[10px] uppercase font-bold text-emerald-600 block mb-1">Revenue Collected</span>
            <span className="text-3xl font-black text-emerald-600">₹{totalCollected.toLocaleString()}</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[10px] uppercase font-bold text-amber-600 block mb-1">Pending Unpaid Dues</span>
            <span className="text-3xl font-black text-amber-600">₹{pendingDues.toLocaleString()}</span>
          </div>
        </div>

        {/* Fee Management Overview */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 border-b pb-3 mb-4 text-sm uppercase">Financial Audit & Dues Control</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase">
                <tr>
                  <th className="p-2.5">Athlete</th>
                  <th className="p-2.5">Amount</th>
                  <th className="p-2.5">Due Date</th>
                  <th className="p-2.5">Payment Date</th>
                  <th className="p-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {feeRecords.map(f => (
                  <tr key={f.id}>
                    <td className="p-2.5 font-bold text-slate-800">{f.boxerName}</td>
                    <td className="p-2.5 font-mono">₹{f.amount}</td>
                    <td className="p-2.5 text-slate-500">{f.dueDate}</td>
                    <td className="p-2.5 text-slate-500">{f.paymentDate}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${f.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                        {f.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};