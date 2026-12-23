import React from 'react';
import { BoxingTimer } from '../../components/timer/BoxingTimer';

export const TimerPage = () => {
  return (
    <div className="min-h-[85vh] flex flex-col justify-center items-center p-6 bg-slate-950 text-white rounded-3xl my-6 max-w-4xl mx-auto border border-slate-800 shadow-2xl">
      <div className="text-center mb-8 space-y-2">
        <span className="px-4 py-1.5 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full text-xs font-black uppercase tracking-widest">
          TRAINING UTILITY
        </span>
        <h1 className="text-4xl font-black tracking-tight text-white">Ring Sparring & Heavy-Bag Timer</h1>
        <p className="text-xs text-slate-400">Customizable round durations, rest periods, and audio bell triggers.</p>
      </div>
      <BoxingTimer />
    </div>
  );
};