import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('boxer');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    // Role-based mock login assignment
    const mockUser = {
      id: role === 'coach' ? 'c1' : role === 'admin' ? 'adm1' : 'b1',
      name: role === 'coach' ? 'Pravin Gohil' : role === 'admin' ? 'Admin User' : 'Aman Sharma',
      email,
      role,
      weight: role === 'boxer' ? 68 : null,
      batch: 'Batch A',
      entryFormCompleted: true
    };

    login(mockUser);
    if (role === 'admin') navigate('/admin/dashboard');
    else if (role === 'coach') navigate('/coach/dashboard');
    else navigate('/boxer/dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full border border-slate-200">
        <div className="text-center mb-6">
          <div className="inline-block bg-blue-900 text-white font-black px-3 py-1.5 rounded-lg text-lg mb-2">LH</div>
          <h2 className="text-2xl font-black text-slate-900">Sign In to Lion Heart</h2>
          <p className="text-xs text-slate-500 mt-1">Access fighter portal, coach console, or admin suite</p>
        </div>

        {error && <div className="mb-4 text-xs font-semibold text-rose-600 bg-rose-50 p-3 rounded-lg border border-rose-200">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Select Profile Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full border border-slate-300 rounded-lg p-2.5 text-sm font-medium bg-slate-50">
              <option value="boxer">Boxer / Athlete</option>
              <option value="coach">Head Coach (Pravin Gohil)</option>
              <option value="admin">System Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="athlete@lionheart.com" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm" />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full border border-slate-300 rounded-lg p-2.5 text-sm" />
          </div>

          <button type="submit" className="w-full py-3 bg-blue-900 hover:bg-blue-800 text-white font-bold rounded-lg transition shadow-md">
            Sign In
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">Need a boxer account? <Link to="/signup" className="text-blue-600 font-bold hover:underline">Register Athlete</Link></p>
        </div>
      </div>
    </div>
  );
};