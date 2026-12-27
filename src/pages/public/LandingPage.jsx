import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import lionHeartLogo from '../../assets/lion-heart-logo.png';
import heroBoxingImg from '../../assets/hero-boxing2.jpg';
import bagImg from '../../assets/bag.jpg';
import glovesImg from '../../assets/gloves2.jpg';
import headguardImg from '../../assets/headguard.jpg';
import ballImg from '../../assets/ball.jpg';
import mouthImg from '../../assets/mouth.jpg';
import padsImg from '../../assets/pads.jpg';

const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M20.52 3.48A11.82 11.82 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.84 9.84 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
  </svg>
);

const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.92 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
  </svg>
);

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
      { threshold: 0.08 }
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

// Direct Google Maps Universal URL (opens Maps app on mobile / exact route on desktop)
const MAPS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=18.9609236,72.8363786';

// Tactile 3D-lip & split-badge buttons
const BTN_TACTILE_RED =
  'group relative inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#E0193B] to-[#C8102E] text-white text-[13px] font-black tracking-[0.08em] uppercase px-6 sm:px-7 py-3.5 border border-[#8E081F] shadow-[0_5px_0_#7F071B,0_12px_24px_rgba(200,16,46,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_7px_0_#7F071B,0_16px_28px_rgba(200,16,46,0.38)] active:translate-y-[4px] active:shadow-[0_1px_0_#7F071B]';

const BTN_TACTILE_DARK =
  'group relative inline-flex items-center justify-center gap-3 rounded-xl bg-white text-[#0B1528] text-[13px] font-black tracking-[0.08em] uppercase px-6 sm:px-7 py-3.5 border border-slate-300 shadow-[0_5px_0_#CBD5E1,0_10px_20px_rgba(11,21,40,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-[0_7px_0_#94A3B8,0_14px_24px_rgba(11,21,40,0.12)] active:translate-y-[4px] active:shadow-[0_1px_0_#CBD5E1]';

const BTN_NAV_SPLIT =
  'group inline-flex items-center rounded-full bg-gradient-to-b from-[#E0193B] to-[#C8102E] p-1 pl-5 text-white text-[11px] font-black tracking-[0.12em] uppercase border border-[#8E081F] shadow-[0_3px_0_#7F071B,0_8px_18px_rgba(200,16,46,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_5px_0_#7F071B,0_12px_22px_rgba(200,16,46,0.35)] active:translate-y-[2px] active:shadow-none';

export const LandingPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const schedule = [
    { batch: 'Batch 1', days: 'Monday – Friday', time: '04:30 PM – 06:00 PM', tag: 'ACTIVE' },
    { batch: 'Batch 2', days: 'Monday – Friday', time: '06:00 PM – 07:30 PM', tag: 'ACTIVE' },
  ];

  const programs = [
    {
      badge: 'For Everyone',
      title: 'Fitness & Conditioning',
      desc: 'Not just boxing—build total-body strength, stamina, agility, and core endurance through high-energy functional workouts suitable for beginners and non-fighters.',
      accent: 'border-[#C8102E]',
      badgeStyle: 'bg-[#C8102E]/10 text-[#C8102E]',
    },
    {
      badge: 'Nutrition',
      title: 'Diet for Weight Loss & Gain',
      desc: 'Practical meal and nutrition guidance tailored to your goal—healthy fat loss, lean muscle gain, daily energy for school athletes, or making weight safely.',
      accent: 'border-[#D97706]',
      badgeStyle: 'bg-[#D97706]/10 text-[#B45309]',
    },
    {
      badge: 'Parents’ Choice',
      title: 'Confidence & Self-Discipline',
      desc: 'A positive, screen-free evening routine that teaches kids focus, respect, emotional control, and practical self-defense from age 5 onwards.',
      accent: 'border-[#0B1528]',
      badgeStyle: 'bg-[#0B1528]/10 text-[#0B1528]',
    },
    {
      badge: 'Safety First',
      title: 'Supervised, Age-Wise Training',
      desc: 'With over 20 years of teaching experience, Coach Pravin Gohil enforces strict warm-ups, certified gear, and zero reckless sparring for beginners.',
      accent: 'border-emerald-600',
      badgeStyle: 'bg-emerald-50 text-emerald-700',
    },
    {
      badge: 'Competitive',
      title: 'Tournament & Ring Prep',
      desc: 'Backed by 30+ years in boxing—structured coaching in fundamentals, combinations, pad work, and ring IQ for district, state, and national bouts.',
      accent: 'border-[#C8102E]',
      badgeStyle: 'bg-[#C8102E]/10 text-[#C8102E]',
    },
    {
      badge: 'Family Friendly',
      title: 'Parent Transparency & Portal',
      desc: 'Track attendance, fee status, and batch updates easily. Girls and boys train side by side in a respectful, coach-monitored environment.',
      accent: 'border-[#D97706]',
      badgeStyle: 'bg-[#D97706]/10 text-[#B45309]',
    },
  ];

  const menDivisions = [
    { name: 'Flyweight', weight: '48 - 50 kg' },
    { name: 'Bantamweight', weight: '50 - 55 kg' },
    { name: 'Lightweight', weight: '55 - 60 kg' },
    { name: 'Welterweight', weight: '60 - 65 kg' },
    { name: 'Light middleweight', weight: '65 - 70 kg' },
    { name: 'Middleweight', weight: '70 - 75 kg' },
    { name: 'Light heavyweight', weight: '75 - 80 kg' },
    { name: 'Cruiserweight', weight: '80 - 85 kg' },
    { name: 'Heavyweight', weight: '85 - 90 kg' },
    { name: 'Super heavyweight', weight: '90+ kg' },
  ];

  const womenDivisions = [
    { name: 'Light flyweight', weight: '45 - 48 kg' },
    { name: 'Flyweight', weight: '48 - 51 kg' },
    { name: 'Bantamweight', weight: '51 - 54 kg' },
    { name: 'Featherweight', weight: '54 - 57 kg' },
    { name: 'Lightweight', weight: '57 - 60 kg' },
    { name: 'Welterweight', weight: '60 - 65 kg' },
    { name: 'Light middleweight', weight: '65 - 70 kg' },
    { name: 'Middleweight', weight: '70 - 75 kg' },
    { name: 'Light heavyweight', weight: '75 - 80 kg' },
    { name: 'Heavyweight', weight: '80+ kg' },
  ];

  const equipment = [
    {
      name: 'Heavy Bags',
      image: bagImg,
      alt: 'Heavy punching bag at Lion Heart Boxing Club',
      bg: 'bg-[#0B1528]/[0.05]',
      text: 'text-[#0B1528] group-hover:text-[#C8102E]',
    },
    {
      name: 'Boxing Gloves',
      image: glovesImg,
      alt: 'High-quality boxing gloves',
      bg: 'bg-[#C8102E]/[0.07]',
      text: 'text-[#C8102E]',
    },
    {
      name: 'Headguards',
      image: headguardImg,
      alt: 'Protective boxing headguard',
      bg: 'bg-[#F59E0B]/[0.12]',
      text: 'text-[#D97706]',
    },
    {
      name: 'Reflex Balls',
      image: ballImg,
      alt: 'Speed and reflex training ball',
      bg: 'bg-emerald-500/[0.08]',
      text: 'text-emerald-700 group-hover:text-[#0B1528]',
    },
    {
      name: 'Mouthguards',
      image: mouthImg,
      alt: 'Protective boxing mouthguard',
      bg: 'bg-sky-500/[0.08]',
      text: 'text-sky-700 group-hover:text-[#0B1528]',
    },
    {
      name: 'Focus Pads',
      image: padsImg,
      alt: 'Boxing focus pads and mitts',
      bg: 'bg-purple-500/[0.08]',
      text: 'text-purple-700 group-hover:text-[#0B1528]',
    },
  ];

  const clubStats = [
    { label: 'In Boxing', value: '30+ Yrs', accent: 'text-[#C8102E]' },
    { label: 'Coaching Experience', value: '20+ Yrs', accent: 'text-[#D97706]' },
    { label: 'Training Days', value: 'Mon – Fri', accent: 'text-[#0B1528]' },
    { label: 'Daily Focus', value: 'Fitness & Diet', accent: 'text-[#0B1528]' },
    { label: 'Age Group', value: '5+ Years', accent: 'text-[#0B1528]' },
  ];

  const faqs = [
    {
      q: 'Is it safe for young children (age 5+) and beginners?',
      a: 'Yes. Young kids and beginners focus on coordination, footwork, stamina, and proper punching form on bags and pads. There is zero reckless sparring—every session is fully supervised by Coach Pravin Gohil.',
    },
    {
      q: 'Can I join only for fitness, weight loss, or weight gain?',
      a: 'Absolutely. Many members train purely for cardio, fat burn, strength, and discipline—without ever stepping into a competitive bout. Basic diet guidance is included to match your goal.',
    },
    {
      q: 'What should I bring on my first day?',
      a: 'Just comfortable sportswear, socks, sports shoes, a water bottle, a small towel, and an extra T-shirt. Club gear is available while you get started; hand wraps and mouthguards will be told when to buy once you progress.',
    },
    {
      q: 'Do girls and boys train in the same batches?',
      a: 'Yes, girls and boys train together in a respectful, disciplined, and safe environment across both Batch 1 and Batch 2.',
    },
  ];

  const tickerItems = [
    '30+ YEARS IN BOXING',
    '20+ YEARS COACHING EXPERIENCE',
    'HEAD COACH: PRAVIN GOHIL',
    'BOXING & TOTAL FITNESS',
    'WEIGHT LOSS & WEIGHT GAIN DIET GUIDANCE',
    'GIRLS & BOYS TRAINED TOGETHER',
    'AGE 5+ WELCOME',
    'SAFE & SUPERVISED ENVIRONMENT',
    'MONDAY – FRIDAY BATCHES',
  ];

  const navItems = ['About', 'Programs', 'Schedule', 'Divisions', 'FAQ', 'Contact'];

  return (
    <div className="min-h-screen bg-white text-[#0B1528] font-sans antialiased selection:bg-[#C8102E] selection:text-white overflow-x-hidden">
      {/* Top Utility Bar */}
      <div className="bg-[#0B1528] text-white border-b border-[#C8102E]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-center sm:justify-between text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F59E0B] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F59E0B]" />
            </span>
            <span className="truncate">30+ Yrs in Boxing &bull; 20+ Yrs Coaching</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-slate-200">
            <span>Head Coach: <strong className="text-[#F59E0B]">Pravin Gohil</strong></span>
            <span className="text-slate-600">|</span>
            <span>Girls &amp; Boys Welcome (5+ Yrs)</span>
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <header className="bg-white/95 backdrop-blur-md text-[#0B1528] sticky top-0 z-50 border-b border-slate-200 shadow-[0_1px_12px_rgba(11,21,40,0.04)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 sm:h-24 flex items-center justify-between py-2">
          <Link to="/" className="flex items-center gap-3 sm:gap-4 group">
            <img
              src={lionHeartLogo}
              alt="Lion Heart Boxing Club"
              className="w-14 h-14 sm:w-20 sm:h-20 object-contain transition-transform duration-300 group-hover:scale-105 group-hover:rotate-1"
            />
            <div className="leading-none">
              <span className="block text-lg sm:text-xl font-black uppercase tracking-[0.06em] text-[#0B1528] group-hover:text-[#C8102E] transition-colors">
                Lion Heart
              </span>
              <span className="block text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-[#D97706] mt-1">
                Boxing Club
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-[12px] font-bold uppercase tracking-[0.14em] text-slate-600">
            {navItems.map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="relative py-1 hover:text-[#C8102E] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#C8102E] after:to-[#F59E0B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link to="/login" className={`${BTN_NAV_SPLIT} hidden sm:inline-flex`}>
              <span>Member Portal</span>
              <span className="ml-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#C8102E] text-xs font-black transition-transform duration-200 group-hover:translate-x-0.5">
                &rarr;
              </span>
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#0B1528] border border-slate-300 shadow-[0_3px_0_#CBD5E1] transition-all duration-150 active:translate-y-[3px] active:shadow-none"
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

        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-5 py-5 space-y-3 animate-hero">
            {navItems.map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block py-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-700 hover:text-[#C8102E] transition-colors"
              >
                {label}
              </a>
            ))}
            <Link to="/login" onClick={() => setMenuOpen(false)} className={`${BTN_TACTILE_RED} w-full mt-3`}>
              <span>Member Portal</span>
              <span>&rarr;</span>
            </Link>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-white text-[#0B1528] border-b border-slate-200 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center lg:bg-right bg-no-repeat animate-ken-burns"
          style={{ backgroundImage: `url(${heroBoxingImg})` }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 to-white/10 md:from-white/85 md:via-white/45 md:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-white/30 md:hidden" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-12 sm:py-16 lg:py-24">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6 animate-hero">
              <span className="w-10 sm:w-12 h-[3px] bg-gradient-to-r from-[#C8102E] to-[#F59E0B]" />
              <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#0B1528]">
                Boxing &bull; Fitness &bull; Nutrition
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-[-0.02em] leading-[1.04] text-[#0B1528] animate-hero delay-100">
              Built for the{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] via-[#E11D48] to-[#D97706]">
                Ring.
              </span>
              <br />
              Trained for Life.
            </h1>

            <p className="mt-5 sm:mt-6 text-sm sm:text-lg text-slate-800 leading-relaxed max-w-2xl font-medium animate-hero delay-200">
              Backed by <strong className="text-[#0B1528]">30+ years in boxing</strong> and <strong className="text-[#0B1528]">20+ years of coaching</strong> under Head Coach Pravin Gohil—Lion Heart Boxing Club offers full-body fitness, weight-loss &amp; weight-gain diet guidance, and safe training for girls and boys aged 5+.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 animate-hero delay-300">
              <Link to="/login" className={`${BTN_TACTILE_RED} w-full sm:w-auto`}>
                <span>Access Portal</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/20 text-xs transition-transform duration-200 group-hover:translate-x-1">
                  &rarr;
                </span>
              </Link>
              <a href="#programs" className={`${BTN_TACTILE_DARK} w-full sm:w-auto`}>
                <span>Explore Programs</span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-[#0B1528] text-xs transition-transform duration-200 group-hover:translate-y-0.5">
                  &darr;
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="relative border-t border-slate-200 bg-white/95 backdrop-blur-sm animate-hero delay-400">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {clubStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-4 sm:py-5 px-2 sm:px-4 lg:px-6 first:lg:pl-0 group transition-colors hover:bg-slate-50/70 ${
                  idx === clubStats.length - 1 ? 'col-span-2 md:col-span-1 text-center sm:text-left' : ''
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  {stat.label}
                </p>
                <p className={`mt-1 text-lg sm:text-2xl font-black tracking-tight transition-transform duration-200 group-hover:translate-x-1 ${stat.accent}`}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Marquee Ticker */}
      <div className="bg-gradient-to-r from-[#C8102E] via-[#B91C1C] to-[#0B1528] text-white overflow-hidden py-2.5 border-b border-slate-200">
        <div className="animate-marquee flex items-center gap-10 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em]">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span key={idx} className="flex items-center gap-10 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#F59E0B] text-base leading-none">&diams;</span>
            </span>
          ))}
        </div>
      </div>

      {/* About / Standards Section */}
      <RevealSection id="about" className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
                01 / Club Standards
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight text-[#0B1528]">
                Safe Training, Inclusive Coaching &amp; Quality Gear.
              </h2>
              <div className="w-20 h-[4px] bg-gradient-to-r from-[#C8102E] to-[#F59E0B] mt-4" />

              <div className="mt-6 sm:mt-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {equipment.map((item, idx) => (
                  <div
                    key={item.name}
                    className="group transition-transform duration-300 hover:-translate-y-1"
                    style={{ transitionDelay: `${idx * 40}ms` }}
                  >
                    <div className={`h-24 sm:h-28 ${item.bg} overflow-hidden rounded-sm`}>
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <p className={`mt-1.5 text-[10px] font-black uppercase tracking-[0.14em] transition-colors ${item.text}`}>
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="group border-t-4 border-[#0B1528] hover:border-[#C8102E] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_28px_rgba(11,21,40,0.08)] p-5">
                <h3 className="text-base font-black uppercase tracking-[0.08em] text-[#0B1528] group-hover:text-[#C8102E] transition-colors">
                  Girls &amp; Boys Trained Together
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] text-slate-600 leading-relaxed">
                  An inclusive, respectful training floor where girls and boys train side by side under Head Coach Pravin Gohil (30+ years in boxing, 20+ years teaching).
                </p>
              </div>

              <div className="group border-t-4 border-[#C8102E] hover:border-[#D97706] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_28px_rgba(11,21,40,0.08)] p-5">
                <h3 className="text-base font-black uppercase tracking-[0.08em] text-[#0B1528] group-hover:text-[#D97706] transition-colors">
                  Starting From Age 5
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] text-slate-600 leading-relaxed">
                  Open to beginners and young athletes starting from 5 years of age, building discipline, coordination, fitness, and proper boxing fundamentals.
                </p>
              </div>

              <div className="group border-t-4 border-[#D97706] hover:border-[#C8102E] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_28px_rgba(11,21,40,0.08)] p-5">
                <h3 className="text-base font-black uppercase tracking-[0.08em] text-[#0B1528] group-hover:text-[#C8102E] transition-colors">
                  High-Quality Equipment
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] text-slate-600 leading-relaxed">
                  Train with well-maintained, professional-grade heavy bags, focus mitts, gloves, and protective gear designed for safe daily practice.
                </p>
              </div>

              <div className="group border-t-4 border-[#0B1528] hover:border-[#D97706] bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_10px_28px_rgba(11,21,40,0.08)] p-5">
                <h3 className="text-base font-black uppercase tracking-[0.08em] text-[#0B1528] group-hover:text-[#D97706] transition-colors">
                  Safe &amp; Supervised Environment
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] text-slate-600 leading-relaxed">
                  Strict safety protocols, proper warm-ups, and full coach supervision ensure a secure atmosphere for every athlete on the floor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Programs & Parent Trust Section */}
      <RevealSection id="programs" className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7 sm:mb-8">
            <div className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
                02 / Beyond the Ring
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0B1528]">
                Fitness, Diet &amp; Why Parents Trust Us.
              </h2>
              <div className="w-20 h-[4px] bg-gradient-to-r from-[#C8102E] to-[#F59E0B] mt-3" />
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Whether your goal is weight loss, healthy weight gain, building a child’s confidence, or competing in tournaments—every member learns from a veteran coach.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {programs.map((item, idx) => (
              <div
                key={item.title}
                style={{ transitionDelay: `${idx * 50}ms` }}
                className={`group bg-white border border-slate-200 border-t-4 ${item.accent} p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_30px_rgba(11,21,40,0.08)]`}
              >
                <span className={`inline-block text-[10px] font-black uppercase tracking-[0.16em] px-2.5 py-1 transition-transform duration-300 group-hover:scale-105 ${item.badgeStyle}`}>
                  {item.badge}
                </span>
                <h3 className="mt-3 text-base sm:text-lg font-black uppercase tracking-tight text-[#0B1528] group-hover:text-[#C8102E] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* Training Schedule */}
      <RevealSection id="schedule" className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
                03 / Weekly Sessions
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0B1528]">
                Training Schedule
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Both batches run Monday through Friday. Proper hand wraps and mouthguards are mandatory for sparring.
            </p>
          </div>

          <div className="bg-white border border-slate-200 overflow-x-auto shadow-[0_4px_20px_rgba(11,21,40,0.04)]">
            <table className="w-full text-left border-collapse min-w-[420px]">
              <thead>
                <tr className="bg-[#0B1528] text-white text-[11px] font-bold uppercase tracking-[0.16em]">
                  <th className="py-3.5 px-4 sm:px-6">Batch</th>
                  <th className="py-3.5 px-4 sm:px-6">Days</th>
                  <th className="py-3.5 px-4 sm:px-6">Time</th>
                  <th className="py-3.5 px-4 sm:px-6 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {schedule.map((item) => (
                  <tr
                    key={item.batch}
                    className="group transition-colors duration-200 hover:bg-amber-50/40"
                  >
                    <td className="py-4 px-4 sm:px-6 font-black uppercase tracking-wide text-[#0B1528] whitespace-nowrap transition-transform duration-200 group-hover:translate-x-1.5">
                      {item.batch}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-slate-600 whitespace-nowrap">{item.days}</td>
                    <td className="py-4 px-4 sm:px-6 font-extrabold text-[#C8102E] whitespace-nowrap">
                      {item.time}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {item.tag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 bg-slate-50 border border-slate-200 px-4 sm:px-5 py-3 text-xs text-slate-700">
            <span className="font-black uppercase tracking-[0.14em] text-[#0B1528] w-full sm:w-auto">
              First Day Essentials:
            </span>
            <span>&#10003; Sportswear &amp; Socks</span>
            <span>&#10003; Sports Shoes</span>
            <span>&#10003; Water Bottle, Towel &amp; Extra T-Shirt</span>
            <span className="text-[#C8102E] font-semibold">&#10003; Club Gear Provided Initially</span>
          </div>
        </div>
      </RevealSection>

      {/* Weight Divisions Grid */}
      <RevealSection id="divisions" className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
              04 / Amateur Classification
            </span>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-[#0B1528]">
              Weight Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#C8102E] mb-3 flex items-center gap-3">
                <span className="w-6 h-[3px] bg-[#C8102E]" />
                Elite Men
              </h3>
              <div className="grid grid-cols-2 border-t border-l border-slate-200">
                {menDivisions.map((div) => (
                  <div
                    key={`men-${div.name}`}
                    className="group relative p-3.5 sm:p-4 bg-white border-r border-b border-slate-200 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(11,21,40,0.07)]"
                  >
                    <span className="absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#C8102E] to-[#F59E0B] transition-all duration-300 group-hover:w-full" />
                    <p className="text-xs sm:text-sm font-black uppercase tracking-tight text-[#0B1528] transition-colors group-hover:text-[#C8102E]">
                      {div.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 font-bold">
                      {div.weight}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-[#D97706] mb-3 flex items-center gap-3">
                <span className="w-6 h-[3px] bg-[#D97706]" />
                Elite Women
              </h3>
              <div className="grid grid-cols-2 border-t border-l border-slate-200">
                {womenDivisions.map((div) => (
                  <div
                    key={`women-${div.name}`}
                    className="group relative p-3.5 sm:p-4 bg-white border-r border-b border-slate-200 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(11,21,40,0.07)]"
                  >
                    <span className="absolute top-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#D97706] to-[#C8102E] transition-all duration-300 group-hover:w-full" />
                    <p className="text-xs sm:text-sm font-black uppercase tracking-tight text-[#0B1528] transition-colors group-hover:text-[#D97706]">
                      {div.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 font-bold">
                      {div.weight}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Membership Callout */}
      <RevealSection id="membership" className="py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
              05 / Enrollment
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B1528]">
              Step Into the Corner.
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base leading-relaxed">
              Open to girls and boys starting from <strong className="text-[#0B1528]">5 years of age</strong>. One-time entry fee: <strong className="text-[#D97706]">₹500</strong> &bull; Monthly club fee: <strong className="text-[#C8102E]">₹1,000</strong> (includes boxing, fitness conditioning &amp; basic diet guidance).
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3.5 sm:gap-4 w-full lg:w-auto">
            <Link to="/login" className={`${BTN_TACTILE_RED} w-full sm:w-auto`}>
              <span>Sign In to Portal</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-black/20 text-xs transition-transform duration-200 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
            <Link to="/signup" className={`${BTN_TACTILE_DARK} w-full sm:w-auto`}>
              <span>Register Athlete</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#F59E0B]/20 text-[#B45309] text-sm transition-transform duration-200 group-hover:rotate-90">
                +
              </span>
            </Link>
          </div>
        </div>
      </RevealSection>

      {/* Common Questions (FAQ Accordion) */}
      <RevealSection id="faq" className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="text-center mb-7 sm:mb-8">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
              06 / Common Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B1528]">
              Good to Know Before You Join
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden shadow-[0_2px_16px_rgba(11,21,40,0.03)]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="group w-full px-4 sm:px-6 py-4 flex items-center justify-between text-left gap-3 sm:gap-4 hover:bg-slate-50 transition-colors active:bg-slate-100"
                  >
                    <span className="text-sm sm:text-[15px] font-bold text-[#0B1528]">
                      {faq.q}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border text-base font-black transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#C8102E] border-[#8E081F] text-white rotate-45 shadow-[0_3px_0_#7F071B]'
                          : 'bg-white border-slate-300 text-[#0B1528] shadow-[0_3px_0_#CBD5E1] group-hover:border-[#C8102E] group-hover:text-[#C8102E]'
                      }`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="px-4 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* Location & Contact Section */}
      <RevealSection id="contact" className="py-12 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block mb-2">
                07 / Visit &amp; Contact
              </span>
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-tight text-[#0B1528]">
                Train With Us at the Gym.
              </h2>
              <div className="w-20 h-[4px] bg-gradient-to-r from-[#C8102E] to-[#F59E0B] mt-4" />
              <p className="mt-4 text-sm text-slate-600 leading-relaxed max-w-md">
                Parents and athletes are welcome to visit during Monday–Friday batch hours, message Head Coach Pravin Gohil on WhatsApp, or follow daily updates on Instagram.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3.5">
                <a
                  href="https://wa.me/918898081150?text=Hi%20Lion%20Heart%20Boxing%20Club%2C%20I%20would%20like%20to%20know%20more%20about%20joining."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center sm:justify-start rounded-xl bg-[#25D366] p-1 pr-5 text-white text-[12px] font-black tracking-[0.08em] uppercase border border-[#169C47] shadow-[0_5px_0_#127A37,0_10px_20px_rgba(37,211,102,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1EB857] active:translate-y-[4px] active:shadow-[0_1px_0_#127A37]"
                >
                  <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/15 transition-transform duration-200 group-hover:scale-105">
                    <WhatsAppIcon className="w-4 h-4" />
                  </span>
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href="https://www.instagram.com/lionheartboxingclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto inline-flex items-center justify-center sm:justify-start rounded-xl bg-white p-1 pr-5 text-[#0B1528] text-[12px] font-black tracking-[0.08em] uppercase border border-slate-300 shadow-[0_5px_0_#CBD5E1] transition-all duration-150 hover:-translate-y-0.5 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:border-transparent hover:shadow-[0_5px_0_#8134AF,0_10px_20px_rgba(221,42,123,0.28)] active:translate-y-[4px] active:shadow-none"
                >
                  <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition-all duration-200 group-hover:bg-none group-hover:bg-white/20 group-hover:scale-105">
                    <InstagramIcon className="w-4 h-4" />
                  </span>
                  <span>Instagram</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN_TACTILE_DARK} w-full sm:w-auto`}
                >
                  <span>Get Directions</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-[#0B1528] text-xs transition-transform duration-200 group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-slate-200">
              <div className="group p-5 border-r border-b border-slate-200 transition-all duration-200 hover:bg-slate-50">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#25D366]">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Phone &amp; WhatsApp</span>
                </span>
                <a
                  href="tel:+918898081150"
                  className="mt-1.5 block text-lg font-black tracking-tight text-[#0B1528] group-hover:text-[#C8102E] transition-colors"
                >
                  Connect us on Whatsapp
                </a>
                <a
                  href="https://wa.me/918898081150"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#0B1528] underline underline-offset-4"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Chat on WhatsApp &rarr;</span>
                </a>
              </div>

              <div className="group p-5 border-r border-b border-slate-200 transition-all duration-200 hover:bg-slate-50">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D97706]">
                  <InstagramIcon className="w-3.5 h-3.5 text-[#E1306C]" />
                  <span>Instagram</span>
                </span>
                <a
                  href="https://www.instagram.com/lionheartboxingclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 block text-lg font-black tracking-tight text-[#0B1528] group-hover:text-[#E1306C] transition-colors break-all"
                >
                  @lionheartboxingclub
                </a>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  Training clips, bouts &amp; updates
                </p>
              </div>

              <div className="p-5 border-r border-b border-slate-200 sm:col-span-2 transition-all duration-200 hover:bg-slate-50">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8102E] block">
                  Club Location
                </span>
                <p className="mt-1.5 text-base font-black uppercase tracking-tight text-[#0B1528]">
                  Lion Heart Boxing Club
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  St. Joseph Sunny Skies &bull; Monday – Friday &bull; Batch 1 (04:30 PM – 06:00 PM) &bull; Batch 2 (06:00 PM – 07:30 PM)
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0B1528] hover:text-[#C8102E] border-b-2 border-[#C8102E] pb-0.5 transition-all duration-200 hover:gap-3"
                >
                  Open in Google Maps &rarr;
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Footer */}
      <footer className="bg-[#F4F6F9] text-[#0B1528] border-t border-slate-300 pb-20 sm:pb-5">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 py-6 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
            <img
              src={lionHeartLogo}
              alt="Lion Heart Boxing Club"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
            />
            <div className="leading-tight">
              <p className="text-xs font-black uppercase tracking-[0.12em] text-[#0B1528]">
                Lion Heart Boxing Club
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Head Coach: Pravin Gohil &bull; 30+ Yrs in Boxing &bull; 20+ Yrs Coaching
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3">
            <a
              href="https://wa.me/918898081150"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="group inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-700 border border-slate-300 shadow-[0_2px_0_#CBD5E1] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#25D366] hover:text-white hover:border-[#169C47] active:translate-y-[2px] active:shadow-none"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/lionheartboxingclub/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="group inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-slate-700 border border-slate-300 shadow-[0_2px_0_#CBD5E1] transition-all duration-150 hover:-translate-y-0.5 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:text-white hover:border-transparent active:translate-y-[2px] active:shadow-none"
            >
              <InstagramIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:scale-110" />
              <span>Instagram</span>
            </a>
            <p className="w-full sm:w-auto text-[10px] uppercase tracking-[0.12em] text-slate-500">
              &copy; 2026 Lion Heart Boxing Club. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick-Action Button */}
      <a
        href="https://wa.me/918898081150?text=Hi%20Lion%20Heart%20Boxing%20Club%2C%20I%20would%20like%20to%20know%20more%20about%20joining."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1EB857] text-white text-[11px] sm:text-xs font-black uppercase tracking-[0.1em] px-4 py-3 sm:px-5 sm:py-3.5 shadow-[0_10px_25px_rgba(37,211,102,0.45)] ring-4 ring-white/80 transition-all duration-300 hover:-translate-y-1.5 hover:scale-105 active:scale-95 animate-bounce"
        style={{ animationDuration: '3s' }}
      >
        <WhatsAppIcon className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};