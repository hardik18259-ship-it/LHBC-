import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import lionHeartLogo from '../../assets/lion-heart-logo.png';
import heroBoxingImg from '../../assets/hero-boxing.jpg';

const RevealSection = ({ children, className = '', id }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
};

export const LandingPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const schedule = [
    { batch: 'Batch A — Senior & Competitive', days: 'Monday – Friday', time: '04:30 PM – 06:00 PM' },
    { batch: 'Batch B — Amateur Development', days: 'Monday – Friday', time: '06:15 PM – 07:45 PM' },
  ];

  const divisions = [
    { name: 'Flyweight', limit: '51 kg', code: 'FLY' },
    { name: 'Featherweight', limit: '57 kg', code: 'FEW' },
    { name: 'Lightweight', limit: '63.5 kg', code: 'LWT' },
    { name: 'Welterweight', limit: '71 kg', code: 'WWT' },
    { name: 'Middleweight', limit: '75 kg', code: 'MWT' },
    { name: 'Light Heavyweight', limit: '80 kg', code: 'LHW' },
    { name: 'Heavyweight', limit: '92 kg', code: 'HVY' },
    { name: 'Super Heavyweight', limit: '+92 kg', code: 'SHV' },
  ];

  const clubStats = [
    { label: 'Club Fee (Monthly)', value: '₹1,000' },
    { label: 'Entry Fee (One-Time)', value: '₹500' },
    { label: 'Age Group', value: '5+ Years' },
    { label: 'Training Days', value: 'Mon – Fri' },
  ];

  return (
    <div className="min-h-screen bg-white text-[#0B1528] font-sans antialiased selection:bg-[#C8102E] selection:text-white">
      {/* Top Utility Bar */}
      <div className="bg-white text-slate-600 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-9 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span>Affiliated Amateur Training Center</span>
          <div className="hidden sm:flex items-center gap-6">
            <span>Head Coach: Pravin Gohil</span>
            <span className="text-slate-300">|</span>
            <span>Girls &amp; Boys Welcome (5+ Yrs)</span>
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <header className="bg-white/95 backdrop-blur-sm text-[#0B1528] sticky top-0 z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
          {/* Brand Wordmark */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <img
              src={lionHeartLogo}
              alt="Lion Heart Boxing Club"
              className="w-11 h-11 object-contain p-0.5 border border-slate-200 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-none">
              <span className="block text-lg font-black uppercase tracking-[0.06em] text-[#0B1528]">
                Lion Heart
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.26em] text-slate-500 mt-1">
                Boxing Club
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-8 text-[12px] font-bold uppercase tracking-[0.14em] text-slate-600">
            {['About', 'Schedule', 'Divisions', 'Membership', 'Contact'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="relative py-1 hover:text-[#C8102E] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#C8102E] after:transition-all after:duration-300 hover:after:w-full"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center justify-center bg-[#C8102E] hover:bg-[#A60D26] text-white text-[12px] font-bold uppercase tracking-[0.14em] px-6 py-3 transition-all duration-200 active:scale-[0.98]"
            >
              Member Portal
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-[#0B1528] hover:text-[#C8102E] border border-slate-300 transition-colors"
              aria-label="Toggle Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-6 py-6 space-y-4 animate-hero">
            {['About', 'Schedule', 'Divisions', 'Membership', 'Contact'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-700 hover:text-[#C8102E] transition-colors"
              >
                {label}
              </a>
            ))}
            <Link
              to="/login"
              className="block text-center bg-[#C8102E] text-white text-xs font-bold uppercase tracking-[0.14em] px-5 py-3 mt-4"
            >
              Member Portal
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-white text-[#0B1528] border-b border-slate-200 overflow-hidden">
        {/* Background Amateur Boxing Image */}
        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-right bg-no-repeat transition-transform duration-1000 scale-100"
          style={{ backgroundImage: `url(${heroBoxingImg})` }}
        />

        {/* Reduced White Editorial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-white/25 md:hidden" />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-8 animate-hero">
              <span className="w-12 h-[3px] bg-[#C8102E]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-700">
                Discipline &bull; Technique &bull; Competition
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[-0.02em] leading-[1.02] text-[#0B1528] animate-hero delay-100">
              Built for the <span className="text-[#C8102E]">Ring.</span>
              <br />
              Trained for Life.
            </h1>

            <p className="mt-8 text-base sm:text-lg text-slate-800 leading-relaxed max-w-2xl font-normal animate-hero delay-200">
              Lion Heart Boxing Club delivers safe, structured amateur boxing training for girls and boys aged 5 years and above under Head Coach Pravin Gohil—equipped with high-quality gear and a dedicated portal for athletes, coaches, and administrators.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4 animate-hero delay-300">
              <Link
                to="/login"
                className="bg-[#C8102E] hover:bg-[#A60D26] text-white text-[12px] font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                Access Portal
              </Link>
              <a
                href="#schedule"
                className="bg-white/90 border border-[#0B1528] hover:bg-[#0B1528] hover:text-white text-[#0B1528] text-[12px] font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                View Training Schedule
              </a>
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="relative border-t border-slate-200 bg-white/95 backdrop-blur-[2px] animate-hero delay-400">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {clubStats.map((stat) => (
              <div key={stat.label} className="py-6 lg:px-8 first:lg:pl-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xl sm:text-2xl font-black tracking-tight text-[#0B1528]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About / Standards Section */}
      <RevealSection id="about" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-3">
                01 / Club Standards
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-tight text-[#0B1528]">
                Safe Training, Inclusive Coaching &amp; Quality Gear.
              </h2>
              <div className="w-16 h-[3px] bg-[#0B1528] mt-6" />
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="border-t-2 border-[#0B1528] pt-5 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[#0B1528]">
                  Girls &amp; Boys Trained Together
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  An inclusive, respectful training floor where girls and boys train side by side under the direct guidance of Head Coach Pravin Gohil.
                </p>
              </div>

              <div className="border-t-2 border-[#C8102E] pt-5 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[#0B1528]">
                  Starting From Age 5
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Open to beginners and young athletes starting from 5 years of age, building discipline, coordination, fitness, and proper boxing fundamentals.
                </p>
              </div>

              <div className="border-t-2 border-[#C8102E] pt-5 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[#0B1528]">
                  High-Quality Equipment
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Train with well-maintained, professional-grade heavy bags, focus mitts, gloves, and protective gear designed for safe daily practice.
                </p>
              </div>

              <div className="border-t-2 border-[#0B1528] pt-5 transition-transform duration-300 hover:-translate-y-1">
                <h3 className="text-sm font-black uppercase tracking-[0.1em] text-[#0B1528]">
                  Safe &amp; Supervised Environment
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Strict safety protocols, proper warm-ups, and full coach supervision ensure a secure atmosphere for every athlete on the floor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Training Schedule Table */}
      <RevealSection id="schedule" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-3">
                02 / Weekly Sessions
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0B1528]">
                Training Schedule
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Both batches operate Monday through Friday under direct coaching supervision. Proper hand wraps and mouthguards are mandatory for sparring.
            </p>
          </div>

          <div className="bg-white border border-slate-200 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white text-[#0B1528] border-b-2 border-[#0B1528] text-[11px] font-bold uppercase tracking-[0.16em]">
                  <th className="py-4 px-6">Batch</th>
                  <th className="py-4 px-6">Days</th>
                  <th className="py-4 px-6">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {schedule.map((item) => (
                  <tr
                    key={item.batch}
                    className="group transition-colors duration-200 hover:bg-slate-50"
                  >
                    <td className="py-5 px-6 font-bold text-[#0B1528] transition-transform duration-200 group-hover:translate-x-1">
                      {item.batch}
                    </td>
                    <td className="py-5 px-6 text-slate-600">{item.days}</td>
                    <td className="py-5 px-6 font-semibold text-[#C8102E] whitespace-nowrap">
                      {item.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </RevealSection>

      {/* Weight Divisions Grid */}
      <RevealSection id="divisions" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-3">
              03 / Amateur Classification
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0B1528]">
              Weight Divisions
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-slate-200">
            {divisions.map((div) => (
              <div
                key={div.code}
                className="group p-6 bg-white border-r border-b border-slate-200 transition-all duration-300 hover:border-[#C8102E] hover:-translate-y-0.5 hover:shadow-sm"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block">
                  {div.code}
                </span>
                <p className="mt-2 text-base font-black uppercase tracking-tight text-[#0B1528] transition-colors group-hover:text-[#C8102E]">
                  {div.name}
                </p>
                <p className="mt-1 text-xs text-slate-500 font-semibold">
                  Up to {div.limit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Membership Callout */}
      <RevealSection id="membership" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-3">
              04 / Enrollment
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[#0B1528]">
              Step Into the Corner.
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              Open to girls and boys starting from <strong className="text-[#0B1528]">5 years of age</strong>. New members pay a one-time entry fee of <strong className="text-[#0B1528]">₹500</strong> and a monthly club fee of <strong className="text-[#0B1528]">₹1,000</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/login"
              className="bg-[#C8102E] hover:bg-[#A60D26] text-white text-[12px] font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Sign In to Portal
            </Link>
            <Link
              to="/signup"
              className="border border-[#0B1528] hover:bg-[#0B1528] hover:text-white text-[#0B1528] text-[12px] font-bold uppercase tracking-[0.16em] px-8 py-4 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Register Athlete
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* Location & Contact Section */}
      <RevealSection id="contact" className="py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Heading */}
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-3">
                05 / Visit &amp; Contact
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-tight text-[#0B1528]">
                Train With Us at the Gym.
              </h2>
              <div className="w-16 h-[3px] bg-[#0B1528] mt-6" />
              <p className="mt-6 text-sm text-slate-600 leading-relaxed max-w-md">
                Drop in during Monday–Friday batch hours, message Head Coach Pravin Gohil on WhatsApp for trial info, or follow daily training updates on Instagram.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/918898081150?text=Hi%20Lion%20Heart%20Boxing%20Club%2C%20I%20would%20like%20to%20know%20more%20about%20joining."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#C8102E] hover:bg-[#A60D26] text-white text-[12px] font-bold uppercase tracking-[0.14em] px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  WhatsApp Us
                </a>
                <a
                  href="https://share.google/fX7L16UMPvxQHfbtd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#0B1528] hover:bg-[#0B1528] hover:text-white text-[#0B1528] text-[12px] font-bold uppercase tracking-[0.14em] px-6 py-3.5 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  Get Directions
                </a>
              </div>
            </div>

            {/* Right Structured Contact Grid */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200">
              {/* Phone / WhatsApp */}
              <div className="p-6 border-r border-b border-slate-200 transition-colors duration-200 hover:bg-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block">
                  Phone &amp; WhatsApp
                </span>
                <a
                  href="tel:+918898081150"
                  className="mt-2 block text-lg font-black tracking-tight text-[#0B1528] hover:text-[#C8102E] transition-colors"
                >
                  +91 88980 81150
                </a>
                <a
                  href="https://wa.me/918898081150"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs font-semibold text-slate-500 hover:text-[#0B1528] underline underline-offset-4"
                >
                  Chat on WhatsApp &rarr;
                </a>
              </div>

              {/* Instagram */}
              <div className="p-6 border-r border-b border-slate-200 transition-colors duration-200 hover:bg-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block">
                  Instagram
                </span>
                <a
                  href="https://www.instagram.com/lionheartboxingclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-lg font-black tracking-tight text-[#0B1528] hover:text-[#C8102E] transition-colors break-all"
                >
                  @lionheartboxingclub
                </a>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  Training clips, bouts &amp; updates
                </p>
              </div>

              {/* Location / Maps Link */}
              <div className="p-6 border-r border-b border-slate-200 sm:col-span-2 transition-colors duration-200 hover:bg-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block">
                  Gym Location
                </span>
                <p className="mt-2 text-base font-black uppercase tracking-tight text-[#0B1528]">
                  Lion Heart Boxing Club
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Monday – Friday &bull; Batch A (04:30 PM – 06:00 PM) &bull; Batch B (06:15 PM – 07:45 PM)
                </p>
                <a
                  href="https://share.google/fX7L16UMPvxQHfbtd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0B1528] hover:text-[#C8102E] border-b-2 border-[#C8102E] pb-0.5 transition-all duration-200 hover:gap-3"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Footer */}
      <footer className="bg-[#F4F6F9] text-[#0B1528] border-t border-slate-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={lionHeartLogo}
              alt="Lion Heart Boxing Club"
              className="w-8 h-8 object-contain bg-white p-0.5 border border-slate-200"
            />
            <div className="leading-tight">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#0B1528]">
                Lion Heart Boxing Club
              </p>
              <p className="text-[11px] text-slate-600">
                Head Coach: Pravin Gohil &bull; Monday – Friday
              </p>
            </div>
          </div>

          <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
            &copy; 2026 Lion Heart Boxing Club. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};