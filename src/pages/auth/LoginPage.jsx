import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import lionHeartLogo from '../../assets/lion-heart-logo.png';
import heroBoxingImg from '../../assets/hero-boxing2.jpg';
import { AuthContext } from '../../context/AuthContext';

const BTN_TACTILE_RED =
  'group relative inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#E0193B] to-[#C8102E] text-white text-[13px] font-black tracking-[0.08em] uppercase px-6 py-3.5 border border-[#8E081F] shadow-[0_5px_0_#7F071B,0_12px_24px_rgba(200,16,46,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_7px_0_#7F071B,0_16px_28px_rgba(200,16,46,0.38)] active:translate-y-[4px] active:shadow-[0_1px_0_#7F071B] disabled:opacity-60 disabled:pointer-events-none';

const BTN_TACTILE_WHITE =
  'group inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0B1528] text-[12px] font-black tracking-[0.08em] uppercase px-4 py-2.5 border border-slate-300 shadow-[0_3px_0_#CBD5E1] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-[0_4px_0_#94A3B8] active:translate-y-[2px] active:shadow-none';

const EyeOpenIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeCrossedIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.58 10.58a2 2 0 0 0 2.84 2.84" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.88 5.09A10.94 10.94 0 0 1 12 4.75c6 0 9.75 7.25 9.75 7.25a18.2 18.2 0 0 1-3.19 4.31" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.61 6.61A18.35 18.35 0 0 0 2.25 12s3.75 7.25 9.75 7.25a10.8 10.8 0 0 0 4.34-.9" />
  </svg>
);

const USERS_KEY = 'lh_users';
const SESSION_KEY = 'lh_current_user';

const ROLE_DASHBOARD = {
  boxer: '/boxer/dashboard',
  coach: '/coach/dashboard',
  admin: '/admin/dashboard',
};

export const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const auth = useContext(AuthContext);

  const [email, setEmail] = useState(location.state?.email || '');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(
    location.state?.registered ? 'Account created! Sign in with your password.' : ''
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setError('');
    setSuccess('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      let loggedInUser = null;

      if (typeof auth?.login === 'function') {
        loggedInUser = await auth.login(normalizedEmail, password);
      }

      if (!loggedInUser) {
        const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        const matched = users.find(
          (u) => u.email === normalizedEmail && u.password === password
        );
        if (!matched) {
          setError('Invalid email or password. Please register first or try again.');
          setLoading(false);
          return;
        }
        loggedInUser = {
          id: matched.id,
          name: matched.name,
          email: matched.email,
          phone: matched.phone,
          age: matched.age,
          gender: matched.gender,
          batch: matched.batch,
          role: matched.role || 'boxer',
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(loggedInUser));
        if (typeof auth?.setUser === 'function') {
          auth.setUser(loggedInUser);
        }
      }

      const role = loggedInUser?.role || auth?.user?.role || 'boxer';
      const destination = ROLE_DASHBOARD[role] || '/boxer/dashboard';

      setSuccess(`Welcome back, ${loggedInUser?.name || 'Member'}! Redirecting...`);
      setTimeout(() => {
        navigate(destination, { replace: true });
      }, 600);
    } catch (err) {
      setError(err?.message || 'Unable to sign in right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col bg-white text-[#0B1528] font-sans antialiased selection:bg-[#C8102E] selection:text-white overflow-x-hidden">
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -inset-4 bg-cover bg-center lg:bg-right bg-no-repeat scale-105 blur-[6px] animate-ken-burns"
          style={{ backgroundImage: `url(${heroBoxingImg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/88 via-white/78 to-[#0B1528]/25" />
      </div>

      <div className="relative z-10 bg-[#0B1528] text-white border-b border-[#C8102E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-center sm:justify-between text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
            </span>
            <span>Member Portal &bull; Lion Heart Boxing Club</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-slate-200">
            <span>
              Head Coach: <strong className="text-[#F59E0B]">Pravin Gohil</strong>
            </span>
          </div>
        </div>
      </div>

      <header className="relative z-10 px-4 sm:px-6 lg:px-10 py-4 sm:py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" aria-label="Lion Heart Boxing Club Home" className="group inline-flex items-center gap-3">
            <span className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-full overflow-hidden ring-2 ring-[#C8102E]/40 shadow-[0_6px_16px_rgba(11,21,40,0.18)] bg-transparent flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1">
              <img
                src={lionHeartLogo}
                alt="Lion Heart Boxing Club"
                className="w-full h-full object-cover scale-[1.04] mix-blend-multiply"
              />
            </span>
            <div className="leading-none">
              <span className="block text-base sm:text-lg font-black uppercase tracking-[0.06em] text-[#0B1528] group-hover:text-[#C8102E] transition-colors">
                Lion Heart
              </span>
              <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#D97706] mt-1">
                Boxing Club
              </span>
            </div>
          </Link>

          <Link to="/" className={BTN_TACTILE_WHITE}>
            <span className="transition-transform duration-200 group-hover:-translate-x-0.5">&larr;</span>
            <span>Home</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
        <div className="w-full max-w-md animate-hero">
          <div className="bg-white/95 backdrop-blur-md border border-slate-200 border-t-4 border-t-[#C8102E] rounded-2xl shadow-[0_24px_60px_rgba(11,21,40,0.18)] overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-gradient-to-r from-[#C8102E] to-[#F59E0B]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C8102E]">
                  Athlete &amp; Parent Access
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B1528]">
                Sign In to{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] to-[#D97706]">
                  Portal
                </span>
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Track attendance, fee status, and batch updates.
              </p>

              {error && (
                <div role="alert" className="mt-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-[#C8102E]">
                  {error}
                </div>
              )}

              {success && (
                <div role="status" className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-700">
                  {success}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="email" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0B1528] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setError('');
                      }}
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      className="w-full rounded-xl bg-slate-50 border border-slate-300 pl-4 pr-11 py-3 text-sm text-[#0B1528] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Reveal password'}
                      aria-pressed={showPassword}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:text-[#C8102E] hover:bg-slate-100 transition-colors"
                    >
                      {showPassword ? <EyeCrossedIcon /> : <EyeOpenIcon />}
                    </button>
                  </div>
                </div>

                <button type="submit" disabled={loading} className={`${BTN_TACTILE_RED} w-full mt-2`}>
                  <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                  {!loading && (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/20 text-xs transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-600">
                  New to Lion Heart?{' '}
                  <Link
                    to="/signup"
                    className="font-black uppercase tracking-[0.06em] text-[#C8102E] hover:text-[#D97706] underline underline-offset-4 transition-colors"
                  >
                    Register Athlete
                  </Link>
                </p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B1528]/70">
            &copy; 2026 Lion Heart Boxing Club
          </p>
        </div>
      </main>
    </div>
  );
};

export default LoginPage;