import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

const ConfirmEyeIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5l7 3v5.5c0 4.8-3 8.1-7 9.5-4-1.4-7-4.7-7-9.5V6.5l7-3Z" />
    <circle cx="12" cy="12" r="2.2" />
  </svg>
);

const ConfirmEyeOffIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.5l7 3v5.5c0 4.8-3 8.1-7 9.5-4-1.4-7-4.7-7-9.5V6.5l7-3Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15" />
  </svg>
);

const USERS_KEY = 'lh_users';
const SESSION_KEY = 'lh_current_user';

const ROLE_DASHBOARD = {
  boxer: '/boxer/dashboard',
  coach: '/coach/dashboard',
  admin: '/admin/dashboard',
};

const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,79}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateSignupForm(form) {
  const errors = {};

  const trimmedName = form.name.trim();
  if (!trimmedName) {
    errors.name = 'Athlete full name is required.';
  } else if (!NAME_REGEX.test(trimmedName)) {
    errors.name = 'Enter a valid name (letters, spaces, . , - only).';
  }

  const digitsOnly = form.phone.replace(/\D/g, '');
  const normalizedPhone =
    digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly;
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  const ageNum = Number(form.age);
  if (
    form.age === '' ||
    Number.isNaN(ageNum) ||
    !Number.isInteger(ageNum) ||
    ageNum < 5 ||
    ageNum > 90
  ) {
    errors.age = 'Please enter a valid age (5–90 years).';
  }

  if (!['female', 'male', 'other'].includes(form.gender)) {
    errors.gender = 'Please select gender.';
  }

  if (!form.batch) {
    errors.batch = 'Please select a training batch.';
  }

  const normalizedEmail = form.email.trim().toLowerCase();
  if (!normalizedEmail) {
    errors.email = 'Email address is required.';
  } else if (!EMAIL_REGEX.test(normalizedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!form.password) {
    errors.password = 'Password is required.';
  } else if (
    form.password.length < 8 ||
    !/[A-Za-z]/.test(form.password) ||
    !/\d/.test(form.password)
  ) {
    errors.password = 'Use at least 8 characters with 1 letter and 1 number.';
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (form.password !== form.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!form.acceptedTerms) {
    errors.acceptedTerms = 'Please confirm training & safety guidelines.';
  }

  return { errors, normalizedEmail, normalizedPhone, trimmedName, ageNum };
}

export const SignupPage = () => {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    age: '',
    gender: 'female',
    batch: 'Batch 1 (04:30 PM – 06:00 PM)',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [bannerError, setBannerError] = useState('');
  const [bannerSuccess, setBannerSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setForm((prev) => ({ ...prev, [name]: nextValue }));
    setBannerError('');
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setBannerError('');
    setBannerSuccess('');

    const { errors, normalizedEmail, normalizedPhone, trimmedName, ageNum } =
      validateSignupForm(form);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setBannerError('Please fix the highlighted fields before submitting.');
      return;
    }

    setLoading(true);

    try {
      const existingUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
      if (existingUsers.some((u) => u.email === normalizedEmail)) {
        setFieldErrors({ email: 'This email is already registered.' });
        setBannerError('An account with this email already exists. Please sign in.');
        setLoading(false);
        return;
      }

      const payload = {
        id: `boxer_${Date.now()}`,
        name: trimmedName,
        phone: normalizedPhone,
        age: ageNum,
        gender: form.gender,
        batch: form.batch,
        role: 'boxer',
        email: normalizedEmail,
        password: form.password,
        createdAt: new Date().toISOString(),
      };

      if (typeof auth?.signup === 'function') {
        await auth.signup(payload);
      } else if (typeof auth?.register === 'function') {
        await auth.register(payload);
      }

      const updatedUsers = [...existingUsers, payload];
      localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers));

      const sessionUser = {
        id: payload.id,
        name: payload.name,
        email: payload.email,
        phone: payload.phone,
        age: payload.age,
        gender: payload.gender,
        batch: payload.batch,
        role: 'boxer',
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));

      if (typeof auth?.setUser === 'function') {
        auth.setUser(sessionUser);
      }

      setBannerSuccess('Athlete registered! Redirecting to your portal...');
      const target =
        typeof auth?.signup === 'function' || typeof auth?.register === 'function'
          ? ROLE_DASHBOARD.boxer
          : '/login';

      setTimeout(() => {
        navigate(target, {
          state: { email: normalizedEmail, registered: true },
          replace: true,
        });
      }, 700);
    } catch (err) {
      setBannerError(
        err?.message || 'Registration failed. Please check your details and try again.'
      );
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
            <span>Athlete Registration &bull; Lion Heart Boxing Club</span>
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

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="w-full max-w-lg animate-hero">
          <div className="bg-white/95 backdrop-blur-md border border-slate-200 border-t-4 border-t-[#C8102E] rounded-2xl shadow-[0_24px_60px_rgba(11,21,40,0.18)] overflow-hidden">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[3px] bg-gradient-to-r from-[#C8102E] to-[#F59E0B]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C8102E]">
                  New Member Enrollment
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B1528]">
                Register{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] to-[#D97706]">
                  Athlete
                </span>
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Girls &amp; boys aged 5+. Entry fee: ₹500 &bull; Monthly: ₹1,000.
              </p>

              {bannerError && (
                <div role="alert" className="mt-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-semibold text-[#C8102E]">
                  {bannerError}
                </div>
              )}

              {bannerSuccess && (
                <div role="status" className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-emerald-700">
                  {bannerSuccess}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label htmlFor="name" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                    Athlete Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className={`w-full rounded-xl bg-slate-50 border px-4 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white transition-all ${
                      fieldErrors.name
                        ? 'border-[#C8102E] ring-2 ring-[#C8102E]/15'
                        : 'border-slate-300 focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15'
                    }`}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.name}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label htmlFor="phone" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile"
                      className={`w-full rounded-xl bg-slate-50 border px-4 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white transition-all ${
                        fieldErrors.phone
                          ? 'border-[#C8102E] ring-2 ring-[#C8102E]/15'
                          : 'border-slate-300 focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15'
                      }`}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="age" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                      Age (5+)
                    </label>
                    <input
                      id="age"
                      name="age"
                      type="text"
                      inputMode="numeric"
                      value={form.age}
                      onChange={handleChange}
                      placeholder="e.g. 12"
                      className={`w-full rounded-xl bg-slate-50 border px-4 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white transition-all ${
                        fieldErrors.age
                          ? 'border-[#C8102E] ring-2 ring-[#C8102E]/15'
                          : 'border-slate-300 focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15'
                      }`}
                    />
                    {fieldErrors.age && (
                      <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.age}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="gender" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                      Gender
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      value={form.gender}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15 transition-all"
                    >
                      <option value="female">Female</option>
                      <option value="male">Male</option>
                      <option value="other">Prefer not to say</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="batch" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                      Batch (Mon – Fri)
                    </label>
                    <select
                      id="batch"
                      name="batch"
                      value={form.batch}
                      onChange={handleChange}
                      className="w-full rounded-xl bg-slate-50 border border-slate-300 px-4 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15 transition-all"
                    >
                      <option value="Batch 1 (04:30 PM – 06:00 PM)">Batch 1 (04:30 – 06:00 PM)</option>
                      <option value="Batch 2 (06:00 PM – 07:30 PM)">Batch 2 (06:00 – 07:30 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`w-full rounded-xl bg-slate-50 border px-4 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white transition-all ${
                      fieldErrors.email
                        ? 'border-[#C8102E] ring-2 ring-[#C8102E]/15'
                        : 'border-slate-300 focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.email}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="password" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={form.password}
                        onChange={handleChange}
                        placeholder="8+ chars, 1 letter & 1 num"
                        autoComplete="new-password"
                        className={`w-full rounded-xl bg-slate-50 border pl-4 pr-11 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white transition-all ${
                          fieldErrors.password
                            ? 'border-[#C8102E] ring-2 ring-[#C8102E]/15'
                            : 'border-slate-300 focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15'
                        }`}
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
                    {fieldErrors.password && (
                      <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.password}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="confirmPassword" className="block text-[11px] font-black uppercase tracking-[0.14em] text-[#0B1528] mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={form.confirmPassword}
                        onChange={handleChange}
                        placeholder="Repeat password"
                        autoComplete="new-password"
                        className={`w-full rounded-xl bg-slate-50 border pl-4 pr-11 py-3 text-sm text-[#0B1528] focus:outline-none focus:bg-white transition-all ${
                          fieldErrors.confirmPassword
                            ? 'border-[#C8102E] ring-2 ring-[#C8102E]/15'
                            : 'border-slate-300 focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/15'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Reveal confirm password'}
                        aria-pressed={showConfirmPassword}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:text-[#D97706] hover:bg-slate-100 transition-colors"
                      >
                        {showConfirmPassword ? <ConfirmEyeOffIcon /> : <ConfirmEyeIcon />}
                      </button>
                    </div>
                    {fieldErrors.confirmPassword && (
                      <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                <div className="pt-1">
                  <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      name="acceptedTerms"
                      checked={form.acceptedTerms}
                      onChange={handleChange}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#C8102E] focus:ring-[#C8102E]"
                    />
                    <span>
                      I confirm the athlete will follow coach-supervised safety rules, bring required gear, and provide accurate parent/guardian details.
                    </span>
                  </label>
                  {fieldErrors.acceptedTerms && (
                    <p className="mt-1 text-xs font-semibold text-[#C8102E]">{fieldErrors.acceptedTerms}</p>
                  )}
                </div>

                <button type="submit" disabled={loading} className={`${BTN_TACTILE_RED} w-full mt-2`}>
                  <span>{loading ? 'Registering...' : 'Register Athlete'}</span>
                  {!loading && (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/20 text-xs transition-transform duration-200 group-hover:translate-x-1">
                      &rarr;
                    </span>
                  )}
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-200 text-center">
                <p className="text-sm text-slate-600">
                  Already registered?{' '}
                  <Link
                    to="/login"
                    className="font-black uppercase tracking-[0.06em] text-[#C8102E] hover:text-[#D97706] underline underline-offset-4 transition-colors"
                  >
                    Sign In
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

export default SignupPage;