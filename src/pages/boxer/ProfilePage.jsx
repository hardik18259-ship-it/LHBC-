import React, { useState, useEffect, useRef } from 'react';
import lionHeartLogo from '../../assets/lion-heart-logo.png';

const PROFILE_KEY = 'lh_boxer_profiles';
const SESSION_KEY = 'lionheart_auth_user';
const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];
const BATCH_OPTIONS = [
  'Batch 1 (04:30 PM – 06:00 PM)',
  'Batch 2 (06:00 PM – 07:30 PM)',
];

const EMPTY_FORM = {
  fullName: '',
  age: '',
  bloodGroup: '',
  phone: '',
  batch: '',
  guardianName: '',
  guardianPhone: '',
  photoDataUrl: '',
};

function normalizeDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateProfile(form) {
  const errors = {};

  const trimmedName = form.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Full name is required.';
  } else if (trimmedName.length < 2 || !/^[A-Za-z][A-Za-z\s.'-]*$/.test(trimmedName)) {
    errors.fullName = 'Enter a valid full name (letters only).';
  }

  const ageNum = Number(form.age);
  if (!String(form.age).trim() || !Number.isInteger(ageNum) || ageNum < 5 || ageNum > 99) {
    errors.age = 'Age must be a whole number between 5 and 99.';
  }

  if (!BLOOD_GROUPS.includes(form.bloodGroup)) {
    errors.bloodGroup = 'Select a valid blood group.';
  }

  const phoneDigits = normalizeDigits(form.phone);
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid 10–15 digit phone number.';
  }

  if (!BATCH_OPTIONS.includes(form.batch)) {
    errors.batch = 'Select an official training batch.';
  }

  const trimmedGuardian = form.guardianName.trim();
  if (!trimmedGuardian) {
    errors.guardianName = 'Parents / Guardian name is required.';
  } else if (trimmedGuardian.length < 2 || !/^[A-Za-z][A-Za-z\s.'-]*$/.test(trimmedGuardian)) {
    errors.guardianName = 'Enter a valid guardian name (letters only).';
  }

  const guardianDigits = normalizeDigits(form.guardianPhone);
  if (guardianDigits.length < 10 || guardianDigits.length > 15) {
    errors.guardianPhone = 'Enter a valid 10–15 digit guardian phone.';
  } else if (phoneDigits && guardianDigits === phoneDigits) {
    errors.guardianPhone = 'Guardian phone must differ from athlete phone.';
  }

  return errors;
}

export const ProfilePage = ({ user, weightClassBadge, onSaved }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [savedNotice, setSavedNotice] = useState('');
  const [pdfNotice, setPdfNotice] = useState('');
  const cardRef = useRef(null);

  useEffect(() => {
    setForm({
      fullName: user?.name || '',
      age: user?.age ? String(user.age) : '',
      bloodGroup: user?.bloodGroup || '',
      phone: user?.phone || '',
      batch: user?.batch || '',
      guardianName: user?.guardianName || '',
      guardianPhone: user?.guardianPhone || '',
      photoDataUrl: user?.photoDataUrl || '',
    });
    setErrors({});
    setSavedNotice('');
    setPdfNotice('');
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
    setSavedNotice('');
  };

  const handlePhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Only image files are allowed.' }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photo: 'Image must be 2 MB or smaller.' }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, photoDataUrl: String(reader.result || '') }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next.photo;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const validationErrors = validateProfile(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSavedNotice('');
      return;
    }

    const cleaned = {
      fullName: form.fullName.trim(),
      age: String(Number(form.age)),
      bloodGroup: form.bloodGroup,
      phone: normalizeDigits(form.phone),
      batch: form.batch,
      guardianName: form.guardianName.trim(),
      guardianPhone: normalizeDigits(form.guardianPhone),
      photoDataUrl: form.photoDataUrl,
    };

    const emailKey = (user?.email || 'guest').toLowerCase();
    const profiles = JSON.parse(localStorage.getItem(PROFILE_KEY) || '{}');
    const existing = profiles[emailKey] || {};

    const updated = {
      ...existing,
      ...cleaned,
      lhbcId: existing.lhbcId || user?.lhbcId || 'Not Assigned Yet',
      coachVerified: Boolean(existing.coachVerified ?? user?.coachVerified),
      feeVerified: Boolean(existing.feeVerified ?? user?.feeVerified),
      updatedAt: new Date().toISOString(),
    };

    profiles[emailKey] = updated;
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));

    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    if (session && session.email?.toLowerCase() === emailKey) {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          ...session,
          name: cleaned.fullName,
          age: cleaned.age,
          phone: cleaned.phone,
          batch: cleaned.batch,
          bloodGroup: cleaned.bloodGroup,
          guardianName: cleaned.guardianName,
          guardianPhone: cleaned.guardianPhone,
          photoDataUrl: cleaned.photoDataUrl,
        })
      );
    }

    setForm(cleaned);
    setErrors({});
    setSavedNotice('Profile details validated and saved.');
    onSaved?.(updated);
  };

  const verified = Boolean(user?.coachVerified);
  const idBadgeText = user?.lhbcId && user.lhbcId !== 'LHBC-PENDING' ? user.lhbcId : 'Not Assigned Yet';
  const weightBadgeText = weightClassBadge || user?.weightClass || 'Unassigned Class';
  const batchShort = form.batch ? form.batch.split(' (')[0] : 'Not Set';

  const handleDownloadPdf = () => {
    if (!verified) return;
    setPdfNotice('');

    const printWindow = window.open('', '_blank', 'width=540,height=420');
    if (!printWindow) {
      setPdfNotice('Pop-up blocked — using browser print instead.');
      window.print();
      return;
    }

    const photoBlock = form.photoDataUrl
      ? `<img src="${escapeHtml(form.photoDataUrl)}" alt="${escapeHtml(form.fullName || 'Athlete')}" class="photo-img" />`
      : `<div class="photo-placeholder">NO PHOTO</div>`;

    printWindow.document.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Lion Heart ID Card - ${escapeHtml(form.fullName || 'Athlete')}</title>
    <style>
      @page { size: 85.6mm 54mm; margin: 0; }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        width: 85.6mm;
        height: 54mm;
        font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
        background: #ffffff;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .card {
        position: relative;
        width: 85.6mm;
        height: 54mm;
        overflow: hidden;
        border-radius: 2.6mm;
        border: 0.35mm solid #cbd5e1;
        background: linear-gradient(160deg, #ffffff 0%, #f8fafc 70%, #f1f5f9 100%);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .hdr {
        background: linear-gradient(125deg, #C8102E 0%, #8E0B21 55%, #0B1528 100%);
        color: #fff;
        padding: 2.2mm 3.2mm;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 2mm;
        border-bottom: 0.5mm solid #F59E0B;
      }
      .brand { display: flex; align-items: center; gap: 2mm; min-width: 0; }
      .logo {
        width: 6.2mm; height: 6.2mm; border-radius: 999px;
        background: #fff; object-fit: cover; border: 0.3mm solid #F59E0B;
      }
      .club { font-size: 2.4mm; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.1; }
      .pass { font-size: 1.75mm; font-weight: 800; letter-spacing: 0.18em; text-transform: uppercase; color: #FDE68A; margin-top: 0.5mm; }
      .badge {
        background: rgba(11, 21, 40, 0.72);
        border: 0.25mm solid rgba(253, 230, 138, 0.65);
        color: #FDE68A;
        font-size: 1.7mm;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        padding: 0.8mm 1.8mm;
        border-radius: 1mm;
        white-space: nowrap;
      }
      .body {
        display: flex;
        gap: 3mm;
        padding: 2.4mm 3.2mm 1.6mm;
        align-items: center;
        flex: 1;
      }
      .photo-box {
        width: 17.5mm;
        height: 23mm;
        border-radius: 1.4mm;
        overflow: hidden;
        border: 0.35mm solid #0B1528;
        background: #e2e8f0;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .photo-img { width: 100%; height: 100%; object-fit: cover; }
      .photo-placeholder { font-size: 1.8mm; font-weight: 800; color: #64748b; }
      .meta { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 0.9mm; }
      .name { font-size: 3.2mm; font-weight: 900; text-transform: uppercase; color: #0B1528; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .row { display: flex; gap: 2mm; font-size: 2mm; color: #334155; }
      .lbl { font-weight: 800; color: #64748b; text-transform: uppercase; }
      .val { font-weight: 700; color: #0B1528; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ftr {
        background: #0B1528;
        color: #e2e8f0;
        padding: 1.3mm 3.2mm;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 1.75mm;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .ftr strong { color: #F59E0B; }
    </style>
  </head>
  <body>
    <div class="card">
      <div class="hdr">
        <div class="brand">
          <img src="${escapeHtml(lionHeartLogo)}" alt="LHBC" class="logo" />
          <div>
            <div class="club">Lion Heart Boxing Club</div>
            <div class="pass">Athlete Pass</div>
          </div>
        </div>
        <div class="badge">${escapeHtml(idBadgeText)}</div>
      </div>
      <div class="body">
        <div class="photo-box">${photoBlock}</div>
        <div class="meta">
          <div class="name">${escapeHtml(form.fullName || 'Athlete')}</div>
          <div class="row"><span class="lbl">Class:</span><span class="val">${escapeHtml(weightBadgeText)}</span></div>
          <div class="row"><span class="lbl">Age / BG:</span><span class="val">${escapeHtml(form.age || '—')} yrs &bull; ${escapeHtml(form.bloodGroup || '—')}</span></div>
          <div class="row"><span class="lbl">Batch:</span><span class="val">${escapeHtml(batchShort)}</span></div>
          <div class="row"><span class="lbl">Guardian:</span><span class="val">${escapeHtml(form.guardianName || '—')} (${escapeHtml(form.guardianPhone || '—')})</span></div>
        </div>
      </div>
      <div class="ftr">
        <span>Verified Athlete</span>
        <span>Coach: <strong>Pravin Gohil</strong></span>
      </div>
    </div>
    <script>
      window.onload = function () {
        setTimeout(function () { window.print(); }, 180);
      };
    </script>
  </body>
</html>`);
    printWindow.document.close();
    setPdfNotice('Choose "Save as PDF" in the print dialog to download.');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
      <form
        onSubmit={handleSave}
        noValidate
        className="xl:col-span-2 bg-white/95 rounded-md border border-zinc-200 border-t-2 border-t-[#C8102E] p-6 space-y-5 print:hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C8102E]">
              Athlete Account
            </p>
            <h2 className="text-lg font-black uppercase tracking-tight text-zinc-900">
              Profile &amp; Contact Details
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-black uppercase tracking-wider text-indigo-900 bg-indigo-50 border border-indigo-200 px-2.5 py-1.5 rounded-md">
              {weightBadgeText}
            </span>
            <span className="text-xs font-black uppercase tracking-wider text-zinc-800 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-md">
              ID: {idBadgeText}
            </span>
          </div>
        </div>

        {savedNotice && (
          <div className="rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-2.5 text-xs font-bold">
            {savedNotice}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-md bg-zinc-50 border border-zinc-200">
          <div className="w-16 h-20 rounded-sm overflow-hidden bg-white border border-zinc-300 flex items-center justify-center shrink-0">
            {form.photoDataUrl ? (
              <img src={form.photoDataUrl} alt={form.fullName || 'Athlete'} className="w-full h-full object-cover" />
            ) : (
              <span className="text-[10px] font-bold uppercase text-zinc-400">Photo</span>
            )}
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-black uppercase tracking-wider text-zinc-900">ID Card Photograph</p>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="block text-xs text-zinc-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-[#C8102E] file:text-white file:font-bold file:uppercase file:text-[10px] cursor-pointer"
            />
            {errors.photo && <p className="text-[11px] font-semibold text-[#C8102E]">{errors.photo}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
              Full Name *
            </label>
            <input
              name="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={handleChange}
              className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                errors.fullName ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
              }`}
            />
            {errors.fullName && <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.fullName}</p>}
          </div>
          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
              Blood Group *
            </label>
            <select
              name="bloodGroup"
              required
              value={form.bloodGroup}
              onChange={handleChange}
              className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm font-bold text-zinc-900 focus:bg-white focus:outline-none ${
                errors.bloodGroup ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
              }`}
            >
              <option value="">Select</option>
              {BLOOD_GROUPS.map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
            {errors.bloodGroup && <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.bloodGroup}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
              Age *
            </label>
            <input
              name="age"
              type="number"
              min={5}
              max={99}
              required
              value={form.age}
              onChange={handleChange}
              className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                errors.age ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
              }`}
            />
            {errors.age && <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.age}</p>}
          </div>
          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
              Phone *
            </label>
            <input
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                errors.phone ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
              }`}
            />
            {errors.phone && <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.phone}</p>}
          </div>
          <div>
            <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
              Batch *
            </label>
            <select
              name="batch"
              required
              value={form.batch}
              onChange={handleChange}
              className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                errors.batch ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
              }`}
            >
              <option value="">Select batch</option>
              {BATCH_OPTIONS.map((batch) => (
                <option key={batch} value={batch}>{batch}</option>
              ))}
            </select>
            {errors.batch && <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.batch}</p>}
          </div>
        </div>

        <div className="pt-3 border-t border-zinc-200 space-y-3">
          <h3 className="text-xs font-black uppercase tracking-[0.14em] text-zinc-900">
            Parents / Guardian
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
                Parents / Guardian Name *
              </label>
              <input
                name="guardianName"
                type="text"
                required
                value={form.guardianName}
                onChange={handleChange}
                className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                  errors.guardianName ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
                }`}
              />
              {errors.guardianName && (
                <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.guardianName}</p>
              )}
            </div>
            <div>
              <label className="block text-[11px] font-black uppercase tracking-wider text-zinc-700 mb-1">
                Parents / Guardian Phone *
              </label>
              <input
                name="guardianPhone"
                type="tel"
                required
                value={form.guardianPhone}
                onChange={handleChange}
                className={`w-full rounded-md bg-zinc-50 border px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none ${
                  errors.guardianPhone ? 'border-[#C8102E]' : 'border-zinc-300 focus:border-[#C8102E]'
                }`}
              />
              {errors.guardianPhone && (
                <p className="mt-1 text-[11px] font-semibold text-[#C8102E]">{errors.guardianPhone}</p>
              )}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="rounded-md bg-[#C8102E] hover:bg-[#A60D25] text-white text-xs font-black uppercase tracking-[0.1em] px-6 py-3 transition-colors"
        >
          Save Profile
        </button>
      </form>

      {/* Professional CR80 (85.6mm x 54mm) Official ID Card */}
      <div className="bg-white/95 rounded-md border border-zinc-200 border-t-2 border-t-[#C8102E] p-4 flex flex-col items-center">
        <div className="w-full max-w-[342px] flex items-center justify-between mb-3 print:hidden">
          <h2 className="text-xs font-black uppercase tracking-wider text-zinc-900">
            Official ID Card
          </h2>
          <span
            className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-sm border ${
              verified
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-zinc-50 text-zinc-600 border-zinc-200'
            }`}
          >
            {verified ? 'Verified' : 'Pending'}
          </span>
        </div>

        <div
          ref={cardRef}
          style={{ width: '85.6mm', height: '54mm', maxWidth: '100%' }}
          className="relative aspect-[85.6/54] rounded-[10px] overflow-hidden border border-slate-300 bg-gradient-to-br from-white via-slate-50 to-slate-100 flex flex-col justify-between shadow-sm"
        >
          {/* Shaded Crimson-to-Navy Header */}
          <div
            style={{
              background: 'linear-gradient(125deg, #C8102E 0%, #8E0B21 56%, #0B1528 100%)',
            }}
            className="text-white px-3 py-2 flex items-center justify-between gap-2 border-b-2 border-[#F59E0B]"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-6 h-6 rounded-full overflow-hidden bg-white border border-[#F59E0B] flex items-center justify-center shrink-0">
                <img src={lionHeartLogo} alt="LHBC" className="w-full h-full object-cover" />
              </span>
              <div className="leading-none min-w-0">
                <p className="text-[10px] font-black uppercase tracking-wider truncate">
                  Lion Heart Boxing Club
                </p>
                <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-[#FDE68A] mt-0.5">
                  Athlete Pass
                </p>
              </div>
            </div>
            <span className="rounded-xs bg-[#0B1528]/75 border border-[#FDE68A]/60 text-[#FDE68A] text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 shrink-0">
              {idBadgeText}
            </span>
          </div>

          {/* Card Body */}
          <div className="relative px-3 py-2 flex items-center gap-2.5 flex-1 min-h-0">
            <div className="w-[54px] h-[72px] rounded-xs overflow-hidden border border-[#0B1528] bg-slate-100 flex items-center justify-center shrink-0">
              {form.photoDataUrl ? (
                <img src={form.photoDataUrl} alt={form.fullName || 'Athlete'} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[8px] font-bold uppercase text-slate-400">Photo</span>
              )}
            </div>

            <div className="text-[9.5px] leading-[1.3] space-y-0.5 min-w-0 flex-1">
              <p className="text-[11.5px] font-black uppercase text-[#0B1528] truncate">
                {form.fullName || 'Athlete Name'}
              </p>
              <p className="text-slate-600 truncate">
                <span className="font-bold text-slate-400 uppercase text-[8px] mr-1">Class:</span>
                <span className="font-extrabold text-indigo-800">{weightBadgeText}</span>
              </p>
              <p className="text-slate-600 truncate">
                <span className="font-bold text-slate-400 uppercase text-[8px] mr-1">Age/BG:</span>
                {form.age || '—'} &bull; {form.bloodGroup || '—'}
              </p>
              <p className="text-slate-600 truncate">
                <span className="font-bold text-slate-400 uppercase text-[8px] mr-1">Batch:</span>
                {batchShort}
              </p>
              <p className="text-slate-600 truncate">
                <span className="font-bold text-slate-400 uppercase text-[8px] mr-1">Guardian:</span>
                {form.guardianName || '—'}
              </p>
            </div>
          </div>

          {/* Security Footer Strip */}
          <div className="bg-[#0B1528] text-slate-200 px-3 py-1 flex items-center justify-between text-[7.5px] font-bold uppercase tracking-[0.12em]">
            <span>CR80 Official Pass</span>
            <span className="text-[#F59E0B]">Coach: Pravin Gohil</span>
          </div>
        </div>

        {/* Download / Print Controls */}
        <div className="w-full max-w-[342px] mt-4 space-y-2 print:hidden">
          {verified ? (
            <>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="rounded-md bg-[#0B1528] hover:bg-[#16284A] text-[#FDE68A] border border-[#0B1528] text-[11px] font-black uppercase tracking-[0.08em] py-2.5 transition-colors"
                >
                  Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-md bg-[#C8102E] hover:bg-[#A60D25] text-white text-[11px] font-black uppercase tracking-[0.08em] py-2.5 transition-colors"
                >
                  Print ID Card
                </button>
              </div>
              {pdfNotice && (
                <p className="text-[10px] text-center text-slate-600 font-medium">{pdfNotice}</p>
              )}
            </>
          ) : (
            <p className="text-[11px] text-center text-zinc-600 font-medium">
              Coach Pravin Gohil must verify your profile before Download PDF / Print unlocks.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;