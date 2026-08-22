import React, { useState, useEffect, useRef } from 'react';
import { soundManager } from '../../utils/soundEffects';

export const BoxingTimer = () => {
  const [totalRounds, setTotalRounds] = useState(3);
  const [roundDuration, setRoundDuration] = useState(180); // seconds
  const [restDuration, setRestDuration] = useState(60); // seconds

  const [currentRound, setCurrentRound] = useState(1);
  const [timeLeft, setTimeLeft] = useState(180);
  const [isResting, setIsResting] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            soundManager.playBell();
            if (!isResting) {
              if (currentRound >= totalRounds) {
                setIsActive(false);
                clearInterval(timerRef.current);
                return 0;
              }
              setIsResting(true);
              return restDuration;
            } else {
              setIsResting(false);
              setCurrentRound((prev) => prev + 1);
              return roundDuration;
            }
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isActive, isResting, currentRound, totalRounds, roundDuration, restDuration]);

  const handleReset = () => {
    setIsActive(false);
    setCurrentRound(1);
    setIsResting(false);
    setTimeLeft(roundDuration);
  };

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainderSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainderSecs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-800">
      <div className="text-center mb-6">
        <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
          isResting ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
        }`}>
          {isResting ? 'REST PERIOD' : `ROUND ${currentRound} OF ${totalRounds}`}
        </span>
        <div className="text-6xl font-black font-mono tracking-tight my-4">
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-6 text-slate-300 text-sm">
        <div>
          <label className="block text-xs text-slate-400 mb-1">Rounds</label>
          <input
            type="number"
            min="1"
            max="12"
            disabled={isActive}
            value={totalRounds}
            onChange={(e) => setTotalRounds(Number(e.target.value))}
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-center text-white"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Round (s)</label>
          <input
            type="number"
            min="10"
            disabled={isActive}
            value={roundDuration}
            onChange={(e) => {
              setRoundDuration(Number(e.target.value));
              if (!isActive && !isResting) setTimeLeft(Number(e.target.value));
            }}
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-center text-white"
          />
        </div>
        <div>
          <label className="block text-xs text-slate-400 mb-1">Rest (s)</label>
          <input
            type="number"
            min="5"
            disabled={isActive}
            value={restDuration}
            onChange={(e) => setRestDuration(Number(e.target.value))}
            className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-center text-white"
          />
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setIsActive(!isActive)}
          className={`flex-1 py-3 font-semibold rounded-lg transition ${
            isActive ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {isActive ? 'PAUSE' : 'START'}
        </button>
        <button
          onClick={handleReset}
          className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg border border-slate-700 transition"
        >
          RESET
        </button>
      </div>
    </div>
  );
};