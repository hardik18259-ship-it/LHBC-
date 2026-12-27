import React, { useState, useEffect, useRef } from 'react';

const SOUND_FILES = {
  start: '/sounds/bell-start.wav',
  stop: '/sounds/bell-stop.wav',
};

const MAX_CLIP_SEC = 3;

let sharedAudioCtx = null;
const decodedBufferCache = new Map();

function getAudioCtx() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

async function loadSoundBuffer(key) {
  const url = SOUND_FILES[key];
  if (!url) return null;
  if (decodedBufferCache.has(key)) return decodedBufferCache.get(key);

  const ctx = getAudioCtx();
  if (!ctx) return null;

  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const arr = await res.arrayBuffer();
    const buffer = await ctx.decodeAudioData(arr);
    decodedBufferCache.set(key, buffer);
    return buffer;
  } catch {
    return null;
  }
}

function fallbackSynthBell(count = 1) {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;

    for (let i = 0; i < count; i += 1) {
      const t = ctx.currentTime + i * 0.28;
      [523.25, 1094, 1648, 2380].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.18 / (idx + 1), t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 1.2);
      });
    }
  } catch {
    // Ignore restricted audio devices
  }
}

async function playCue(key, soundEnabled) {
  if (!soundEnabled) return;

  if (key === 'warning') {
    fallbackSynthBell(2);
    return;
  }

  const ctx = getAudioCtx();
  const buffer = await loadSoundBuffer(key);

  if (ctx && buffer) {
    const clipDuration = Math.min(MAX_CLIP_SEC, buffer.duration);
    const fadeStart = Math.max(0, clipDuration - 0.12);
    const now = ctx.currentTime;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(1, now);
    if (clipDuration > 0.12) {
      gain.gain.setValueAtTime(1, now + fadeStart);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + clipDuration);
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start(now, 0, clipDuration);
    return;
  }

  const url = SOUND_FILES[key];
  if (url) {
    try {
      const audio = new Audio(url);
      const stopTimeout = window.setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, MAX_CLIP_SEC * 1000);
      audio.addEventListener(
        'ended',
        () => window.clearTimeout(stopTimeout),
        { once: true }
      );
      await audio.play();
      return;
    } catch {
      // Fall through to synth fallback only if file is missing or blocked
    }
  }

  if (key === 'stop') fallbackSynthBell(3);
  else fallbackSynthBell(1);
}

function formatClock(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const TimerPage = ({ embedded = false }) => {
  const [workMin, setWorkMin] = useState(3);
  const [restSec, setRestSec] = useState(60);
  const [totalRounds, setTotalRounds] = useState(6);

  const workSec = Math.max(15, Math.round(Number(workMin || 1) * 60));

  const [currentRound, setCurrentRound] = useState(1);
  const [phase, setPhase] = useState('work'); // 'work' | 'rest' | 'done'
  const [secondsLeft, setSecondsLeft] = useState(180);
  const [running, setRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const intervalRef = useRef(null);

  useEffect(() => {
    if (soundEnabled) {
      loadSoundBuffer('start');
      loadSoundBuffer('stop');
    }
  }, [soundEnabled]);

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (phase === 'work' && prev === 15) {
          playCue('warning', soundEnabled);
        }

        if (prev > 1) return prev - 1;

        if (phase === 'work') {
          if (currentRound >= totalRounds) {
            setRunning(false);
            setPhase('done');
            playCue('stop', soundEnabled);
            return 0;
          }
          setPhase('rest');
          playCue('stop', soundEnabled);
          return restSec;
        }

        if (phase === 'rest') {
          setCurrentRound((r) => r + 1);
          setPhase('work');
          playCue('start', soundEnabled);
          return workSec;
        }

        return 0;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running, phase, currentRound, totalRounds, workSec, restSec, soundEnabled]);

  const handleReset = () => {
    setRunning(false);
    setCurrentRound(1);
    setPhase('work');
    setSecondsLeft(workSec);
  };

  const toggleStart = () => {
    getAudioCtx();
    if (phase === 'done') {
      setCurrentRound(1);
      setPhase('work');
      setSecondsLeft(workSec);
      playCue('start', soundEnabled);
      setRunning(true);
      return;
    }
    if (!running && secondsLeft === workSec && phase === 'work') {
      playCue('start', soundEnabled);
    }
    setRunning((r) => !r);
  };

  const phaseTotal = phase === 'rest' ? restSec : workSec;
  const progress = phase === 'done' ? 0 : Math.max(0, Math.min(1, secondsLeft / Math.max(1, phaseTotal)));
  const RADIUS = 96;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const ringStroke =
    phase === 'work' ? '#E0193B' : phase === 'rest' ? '#10B981' : '#3B82F6';

  return (
    <div className={embedded ? '' : 'max-w-3xl mx-auto p-4 sm:p-6'}>
      <div className="rounded-3xl overflow-hidden bg-zinc-950 text-white border-2 border-zinc-800 shadow-2xl">
        {/* Corner Top Bar */}
        <div className="px-5 sm:px-7 py-4 bg-zinc-900 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-[#C8102E] ring-4 ring-[#C8102E]/25" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-400">
                Lion Heart Ring Clock
              </p>
              <p className="text-sm font-black uppercase tracking-wider text-white">
                Round {currentRound} <span className="text-zinc-500">/ {totalRounds}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span
              className={`px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-[0.16em] ${
                phase === 'work'
                  ? 'bg-[#C8102E] text-white'
                  : phase === 'rest'
                    ? 'bg-emerald-500 text-zinc-950'
                    : 'bg-blue-500 text-white'
              }`}
            >
              {phase === 'work' ? 'Fight / Work' : phase === 'rest' ? 'Corner Rest' : 'Bell Done'}
            </span>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-zinc-200 transition-colors"
            >
              {soundEnabled ? 'Bell On' : 'Muted'}
            </button>
          </div>
        </div>

        {/* Center Dial */}
        <div className="px-6 py-8 flex flex-col items-center">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            <svg viewBox="0 0 220 220" className="w-full h-full -rotate-90">
              <circle
                cx="110"
                cy="110"
                r={RADIUS}
                fill="none"
                stroke="#27272A"
                strokeWidth="12"
              />
              <circle
                cx="110"
                cy="110"
                r={RADIUS}
                fill="none"
                stroke={ringStroke}
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset] duration-700 ease-linear"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-400">
                {phase === 'work' ? 'Active Round' : phase === 'rest' ? 'Recovery' : 'Finished'}
              </span>
              <span className="text-5xl sm:text-6xl font-black tabular-nums tracking-tight text-white mt-1">
                {formatClock(secondsLeft)}
              </span>
              <span className="text-[11px] font-bold text-zinc-400 mt-1">
                Work {workMin} min &bull; Rest {restSec}s
              </span>
            </div>
          </div>

          {/* Round Pips */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: totalRounds }, (_, i) => {
              const rNum = i + 1;
              const isDone = phase === 'done' || rNum < currentRound;
              const isCurrent = phase !== 'done' && rNum === currentRound;
              return (
                <span
                  key={rNum}
                  className={`h-2.5 w-8 rounded-full transition-all ${
                    isCurrent
                      ? 'bg-[#E0193B] ring-2 ring-[#E0193B]/40'
                      : isDone
                        ? 'bg-emerald-500'
                        : 'bg-zinc-800'
                  }`}
                />
              );
            })}
          </div>

          {/* Main Controls */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={toggleStart}
              className="rounded-xl bg-gradient-to-b from-[#E0193B] to-[#C8102E] text-white text-xs font-black uppercase tracking-[0.12em] px-8 py-3.5 border border-[#8E081F] shadow-[0_5px_0_#7F071B] transition-all hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-none"
            >
              {running ? 'Pause Clock' : phase === 'done' ? 'Start New Bout' : 'Ring Bell & Start'}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-white text-zinc-900 text-xs font-black uppercase tracking-[0.12em] px-5 py-3.5 border border-zinc-300 shadow-[0_4px_0_#A1A1AA] transition-all hover:-translate-y-0.5 active:translate-y-[2px] active:shadow-none"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Custom Inputs */}
        <div className="px-5 sm:px-7 py-5 bg-zinc-900/90 border-t border-zinc-800">
          <div className="grid grid-cols-3 gap-3 max-w-md mx-auto text-center">
            <label className="block">
              <span className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1">
                Rounds
              </span>
              <input
                type="number"
                min={1}
                max={15}
                value={totalRounds}
                onChange={(e) => {
                  const v = Math.max(1, Math.min(15, Number(e.target.value) || 1));
                  setRunning(false);
                  setTotalRounds(v);
                  setCurrentRound(1);
                }}
                className="w-full rounded-lg bg-zinc-950 border border-zinc-700 px-2 py-1.5 text-xs font-black text-center text-white focus:border-[#C8102E] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1">
                Work (min)
              </span>
              <input
                type="number"
                min={0.5}
                max={15}
                step={0.5}
                value={workMin}
                onChange={(e) => {
                  const v = Math.max(0.5, Math.min(15, Number(e.target.value) || 1));
                  setRunning(false);
                  setWorkMin(v);
                  if (phase === 'work') setSecondsLeft(Math.round(v * 60));
                }}
                className="w-full rounded-lg bg-zinc-950 border border-zinc-700 px-2 py-1.5 text-xs font-black text-center text-white focus:border-[#C8102E] focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="block text-[10px] font-black uppercase tracking-wider text-zinc-400 mb-1">
                Rest (sec)
              </span>
              <input
                type="number"
                min={10}
                max={300}
                step={5}
                value={restSec}
                onChange={(e) => {
                  const v = Math.max(10, Math.min(300, Number(e.target.value) || 30));
                  setRunning(false);
                  setRestSec(v);
                  if (phase === 'rest') setSecondsLeft(v);
                }}
                className="w-full rounded-lg bg-zinc-950 border border-zinc-700 px-2 py-1.5 text-xs font-black text-center text-white focus:border-[#C8102E] focus:outline-none"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimerPage;