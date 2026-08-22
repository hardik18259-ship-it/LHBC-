import React from 'react';
import { Link } from 'react-router-dom';
import { BoxingTimer } from '../../components/timer/BoxingTimer';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-900 text-white p-2 rounded-lg font-black tracking-widest text-lg">LH</div>
            <span className="font-extrabold text-xl tracking-tight text-blue-950">LION HEART <span className="text-blue-600">BOXING</span></span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-slate-700 hover:text-blue-900 text-sm font-semibold px-3 py-2">
              Sign In
            </Link>
            <Link to="/signup" className="bg-blue-900 hover:bg-blue-800 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm">
              Register Fighter
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-slate-900 text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full text-xs font-semibold mb-4">
            AFFILIATED COLLEGE ACADEMY
          </span>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            DISCIPLINE. POWER. <span className="text-blue-500">RESILIENCE.</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
            Under Head Coach <strong className="text-white">Pravin Gohil</strong>, Lion Heart Boxing Club trains collegiate athletes to dominate amateur & state boxing divisions.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/signup" className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3.5 rounded-xl font-bold text-base shadow-lg transition">
              Join The Club
            </Link>
            <a href="#batches" className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-8 py-3.5 rounded-xl font-bold text-base border border-slate-700 transition">
              View Timings
            </a>
          </div>
        </div>
      </section>

      {/* Coach Feature */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">Head Technical Coach</span>
            <h2 className="text-3xl font-extrabold text-slate-900">Coach Pravin Gohil</h2>
            <p className="text-slate-600 leading-relaxed text-sm">
              With over 15 years of competitive amateur boxing experience and state championships, Coach Gohil leads both tactical endurance and technical footwork drills.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div>
                <span className="block text-2xl font-black text-slate-900">100%</span>
                <span className="text-xs text-slate-500">Dedicated Guidance</span>
              </div>
              <div>
                <span className="block text-2xl font-black text-slate-900">2 Batches</span>
                <span className="text-xs text-slate-500">Mon - Fri Routine</span>
              </div>
            </div>
          </div>
          <div className="bg-slate-100 rounded-2xl p-6 border border-slate-200 text-center">
            <div className="w-24 h-24 bg-blue-900 text-white rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4 shadow-md">
              PG
            </div>
            <h3 className="font-bold text-slate-800">Batch Control & Safety First</h3>
            <p className="text-xs text-slate-500 mt-2">All training modules are regulated under medical clearance & structured weight classes.</p>
          </div>
        </div>
      </section>

      {/* Batches & Fees Schedule */}
      <section id="batches" className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900">Training Batches & Fees</h2>
            <p className="text-slate-500 text-sm mt-1">Monday through Friday daily schedule</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full">Batch A</span>
              <h3 className="text-xl font-bold mt-3 text-slate-900">4:30 PM – 6:00 PM</h3>
              <p className="text-xs text-slate-500 mt-1">Fundamental footwork, heavy-bag conditioning, and endurance.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <span className="text-xs font-semibold px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full">Batch B</span>
              <h3 className="text-xl font-bold mt-3 text-slate-900">6:00 PM – 7:30 PM</h3>
              <p className="text-xs text-slate-500 mt-1">Advanced tactical sparring, division matchups, and ring control.</p>
            </div>
          </div>

          <div className="bg-blue-900 text-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-lg">Standard Club Dues</h4>
              <p className="text-xs text-blue-200">Affordable structured college sports fee scheme.</p>
            </div>
            <div className="flex gap-6 text-center">
              <div>
                <span className="text-xs uppercase text-blue-300 block">Entry Registration</span>
                <span className="text-2xl font-black">₹500</span>
              </div>
              <div className="border-l border-blue-800 pl-6">
                <span className="text-xs uppercase text-blue-300 block">Monthly Membership</span>
                <span className="text-2xl font-black">₹1,000</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built-in Utility: Interactive Round Timer */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900">Official Sparring Timer</h2>
            <p className="text-slate-500 text-sm">Interactive utility built into the Lion Heart system.</p>
          </div>
          <BoxingTimer />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 border-t border-slate-800 text-xs text-center">
        <p>© 2026 Lion Heart Boxing Club. All Rights Reserved. Frontend Project Integration Ready.</p>
      </footer>
    </div>
  );
};