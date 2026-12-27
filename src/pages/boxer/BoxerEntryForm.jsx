import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'lh_boxer_profiles';
const SESSION_KEY = 'lionheart_auth_user';
const ID_COUNTER_KEY = 'lh_boxer_id_counter';

const NAME_REGEX = /^[A-Za-z][A-Za-z\s.'-]{1,79}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_PHOTO_BYTES = 10 * 1024 * 1024; // 10 MB

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

const BTN_TACTILE_RED =
  'group relative inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-b from-[#E0193B] to-[#C8102E] text-white text-xs font-black tracking-[0.08em] uppercase px-6 py-3.5 border border-[#8E081F] shadow-[0_5px_0_#7F071B,0_12px_24px_rgba(200,16,46,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_7px_0_#7F071B,0_16px_28px_rgba(200,16,46,0.38)] active:translate-y-[4px] active:shadow-[0_1px_0_#7F071B] disabled:opacity-60';

function generateUniqueLhbcId() {
  const year = new Date().getFullYear();
  const nextSeq = Number(localStorage.getItem(ID_COUNTER_KEY) || '1000') + 1;
  localStorage.setItem(ID_COUNTER_KEY, String(nextSeq));
  const randomSuffix = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `LHBC-${year}-${nextSeq}-${randomSuffix}`;
}

function normalizeIndianPhone(val) {
  const digits = String(val || '').replace(/\D/g, '');
  return digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
}

export const BoxerEntryForm = ({ user, onSaved }) => {
  const [form, setForm] = useState({
    lhbcId: '',
    photoDataUrl: '',
    photoName: '',
    fullName: '',
    age: '',
    bloodGroup: 'O+',
    phone: '',
    gender: 'female',
    occupation: 'student',
    institutionName: '',
    batch: 'Batch 1 (04:30 PM – 06:00 PM)',
    guardianName: '',
    guardianPhone: '',
    guardianEmail: '',
    medicalNotes: '',
    undertakingHealth: false,
    undertakingLiability: false,
    undertakingRules: false,
    undertakingEmergency: false,
    undertakingFees: false,
    undertakingMedia: false,
    undertakingConduct: false,
    coachVerified: false,
    feeVerified: false,
  });

  const [errors, setErrors] = useState({});
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    const active = user || session;
    const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const emailKey = (active?.email || 'guest').toLowerCase();
    const saved = profiles[emailKey] || {};

    const assignedId = saved.lhbcId || active?.lhbcId || generateUniqueLhbcId();

    setForm((prev) => ({
      ...prev,
      lhbcId: assignedId,
      photoDataUrl: saved.photoDataUrl || '',
      photoName: saved.photoName || '',
      fullName: saved.fullName || active?.name || '',
      age: saved.age || active?.age || '',
      bloodGroup: saved.bloodGroup || 'O+',
      phone: saved.phone || active?.phone || '',
      gender: saved.gender || active?.gender || 'female',
      occupation: saved.occupation || 'student',
      institutionName: saved.institutionName || '',
      batch: saved.batch || active?.batch || 'Batch 1 (04:30 PM – 06:00 PM)',
      guardianName: saved.guardianName || '',
      guardianPhone: saved.guardianPhone || '',
      guardianEmail: saved.guardianEmail || '',
      medicalNotes: saved.medicalNotes || '',
      undertakingHealth: Boolean(saved.undertakingHealth),
      undertakingLiability: Boolean(saved.undertakingLiability),
      undertakingRules: Boolean(saved.undertakingRules),
      undertakingEmergency: Boolean(saved.undertakingEmergency),
      undertakingFees: Boolean(saved.undertakingFees),
      undertakingMedia: Boolean(saved.undertakingMedia),
      undertakingConduct: Boolean(saved.undertakingConduct),
      coachVerified: Boolean(saved.coachVerified),
      feeVerified: Boolean(saved.feeVerified),
    }));
  }, [user]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setStatusMsg('');
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, photo: 'Please upload a valid image file (JPG/PNG).' }));
      return;
    }
    if (file.size >= MAX_PHOTO_BYTES) {
      setErrors((prev) => ({ ...prev, photo: 'Photo must be less than 10 MB.' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        photoDataUrl: String(reader.result || ''),
        photoName: file.name,
      }));
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.photo;
        return copy;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!form.photoDataUrl) {
      nextErrors.photo = 'Passport-size photo is required (less than 10 MB).';
    }

    const cleanName = form.fullName.trim();
    if (!cleanName || !NAME_REGEX.test(cleanName)) {
      nextErrors.fullName = 'Please enter a valid athlete full name.';
    }

    const ageNum = Number(form.age);
    if (form.age === '' || Number.isNaN(ageNum) || !Number.isInteger(ageNum) || ageNum < 5 || ageNum > 90) {
      nextErrors.age = 'Please enter a valid age (5–90 years).';
    }

    const phone = normalizeIndianPhone(form.phone);
    if (!/^[6-9]\d{9}$/.test(phone)) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }

    if (form.occupation === 'student' && !form.institutionName.trim()) {
      nextErrors.institutionName = 'Please enter your school or college name.';
    }

    if (!form.guardianName.trim()) {
      nextErrors.guardianName = 'Parent / guardian name is required.';
    }

    const guardianPhone = normalizeIndianPhone(form.guardianPhone);
    if (!/^[6-9]\d{9}$/.test(guardianPhone)) {
      nextErrors.guardianPhone = 'Please enter a valid 10-digit guardian phone number.';
    }

    const cleanGuardianEmail = form.guardianEmail.trim().toLowerCase();
    if (!cleanGuardianEmail || !EMAIL_REGEX.test(cleanGuardianEmail)) {
      nextErrors.guardianEmail = 'Please enter a valid parent / guardian email address.';
    }

    if (
      !form.undertakingHealth ||
      !form.undertakingLiability ||
      !form.undertakingRules ||
      !form.undertakingEmergency ||
      !form.undertakingFees ||
      !form.undertakingMedia ||
      !form.undertakingConduct
    ) {
      nextErrors.undertaking = 'Please accept all seven mandatory undertaking declarations to proceed.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
    const emailKey = (user?.email || session?.email || 'guest').toLowerCase();

    const record = {
      ...form,
      fullName: cleanName,
      age: ageNum,
      phone,
      guardianPhone,
      guardianEmail: cleanGuardianEmail,
      institutionName: form.occupation === 'student' ? form.institutionName.trim() : '',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const profiles = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    profiles[emailKey] = record;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));

    if (session && session.email === emailKey) {
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          ...session,
          lhbcId: form.lhbcId,
          name: cleanName,
          age: ageNum,
          phone,
          batch: form.batch,
          bloodGroup: form.bloodGroup,
          photoDataUrl: form.photoDataUrl,
        })
      );
    }

    setStatusMsg(
      `Athlete record saved! ID: ${form.lhbcId}. Once verified by Coach Pravin Gohil, your Printable ID Card will unlock in Profile & ID Card.`
    );
    onSaved?.(record);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6 animate-hero">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-zinc-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-6 h-[3px] bg-[#C8102E]" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C8102E]">
              Official Enrollment Record
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-zinc-900">
            Athlete Intake &amp; Undertaking Form
          </h2>
        </div>

        <div className="rounded-xl bg-zinc-900 text-white px-4 py-2.5 border border-[#C8102E]/60 shadow-sm">
          <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-zinc-400">
            Unique LHBC ID
          </span>
          <span className="block text-sm font-black tracking-wider mt-0.5 text-white">
            {form.lhbcId || 'Generating...'}
          </span>
        </div>
      </div>

      {statusMsg && (
        <div role="status" className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-bold text-emerald-700">
          {statusMsg}
        </div>
      )}

      {/* Passport Photo Upload */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-4 rounded-2xl bg-zinc-50 border border-zinc-200">
        <div className="w-24 h-28 rounded-xl overflow-hidden bg-white border-2 border-dashed border-zinc-300 flex items-center justify-center shrink-0">
          {form.photoDataUrl ? (
            <img src={form.photoDataUrl} alt="Athlete passport preview" className="w-full h-full object-cover" />
          ) : (
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 text-center px-2">
              Passport Photo
            </span>
          )}
        </div>
        <div className="flex-1">
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900">
            Upload Passport-Size Photo (Less than 10 MB)
          </label>
          <p className="text-xs text-zinc-600 mt-1 mb-3">
            Required for your official Printable LHBC Membership ID Card and coach attendance sheet.
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="block w-full text-xs text-zinc-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-black file:uppercase file:tracking-wider file:bg-[#C8102E] file:text-white hover:file:bg-[#A60D25] cursor-pointer"
          />
          {form.photoName && <p className="mt-1.5 text-[11px] text-emerald-700 font-semibold">Selected: {form.photoName}</p>}
          {errors.photo && <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.photo}</p>}
        </div>
      </div>

      {/* Athlete Details */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Athlete Full Name
          </label>
          <input
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          />
          {errors.fullName && <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.fullName}</p>}
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Age (5+)
          </label>
          <input
            name="age"
            type="text"
            inputMode="numeric"
            value={form.age}
            onChange={handleChange}
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          />
          {errors.age && <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.age}</p>}
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Blood Group
          </label>
          <select
            name="bloodGroup"
            value={form.bloodGroup}
            onChange={handleChange}
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm font-bold text-[#C8102E] focus:bg-white focus:border-[#C8102E] focus:outline-none"
          >
            {BLOOD_GROUPS.map((bg) => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Phone Number (10-digit)
          </label>
          <input
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="10-digit mobile"
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Gender
          </label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          >
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Prefer not to say</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Training Batch
          </label>
          <select
            name="batch"
            value={form.batch}
            onChange={handleChange}
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          >
            <option value="Batch 1 (04:30 PM – 06:00 PM)">Batch 1 (04:30 – 06:00 PM)</option>
            <option value="Batch 2 (06:00 PM – 07:30 PM)">Batch 2 (06:00 – 07:30 PM)</option>
          </select>
        </div>
      </div>

      {/* Occupation & School/College */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Occupation
          </label>
          <select
            name="occupation"
            value={form.occupation}
            onChange={handleChange}
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          >
            <option value="student">Student</option>
            <option value="working">Working Professional</option>
            <option value="business">Self-Employed / Business</option>
            <option value="homemaker">Homemaker</option>
            <option value="other">Other</option>
          </select>
        </div>

        {form.occupation === 'student' && (
          <div>
            <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
              School / College Name
            </label>
            <input
              name="institutionName"
              type="text"
              value={form.institutionName}
              onChange={handleChange}
              placeholder="e.g. St. Joseph High School"
              className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
            />
            {errors.institutionName && (
              <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.institutionName}</p>
            )}
          </div>
        )}
      </div>

      {/* Parent / Guardian Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-zinc-200">
        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Parent / Guardian Name
          </label>
          <input
            name="guardianName"
            type="text"
            value={form.guardianName}
            onChange={handleChange}
            placeholder="Full name"
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          />
          {errors.guardianName && (
            <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.guardianName}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Guardian Phone (10-digit)
          </label>
          <input
            name="guardianPhone"
            type="tel"
            value={form.guardianPhone}
            onChange={handleChange}
            placeholder="10-digit mobile"
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          />
          {errors.guardianPhone && (
            <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.guardianPhone}</p>
          )}
        </div>

        <div>
          <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
            Parent / Guardian Email
          </label>
          <input
            name="guardianEmail"
            type="email"
            value={form.guardianEmail}
            onChange={handleChange}
            placeholder="parent@example.com"
            className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
          />
          {errors.guardianEmail && (
            <p className="mt-1 text-xs font-semibold text-[#C8102E]">{errors.guardianEmail}</p>
          )}
        </div>
      </div>

      {/* Medical / Injury Notes */}
      <div>
        <label className="block text-[11px] font-black uppercase tracking-[0.12em] text-zinc-900 mb-1">
          Medical / Injury Notes
        </label>
        <textarea
          name="medicalNotes"
          rows={2}
          value={form.medicalNotes}
          onChange={handleChange}
          placeholder="Asthma, past fractures, allergies, wrist/knee issues, or None"
          className="w-full rounded-xl bg-zinc-50 border border-zinc-300 px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#C8102E] focus:outline-none"
        />
      </div>

      {/* Strict Undertaking & Club Liability Waiver (7 Mandatory Declarations) */}
      <div className="rounded-2xl bg-red-50/80 border border-[#C8102E]/30 p-5 space-y-3">
        <h3 className="text-xs font-black uppercase tracking-[0.16em] text-[#C8102E]">
          Strict Athlete &amp; Parent Undertaking (All 7 Mandatory)
        </h3>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingHealth"
            checked={form.undertakingHealth}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>1. Medical Fitness:</strong> I declare that the athlete is medically fit for boxing training and all medical/injury history has been disclosed truthfully.
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingLiability"
            checked={form.undertakingLiability}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>2. No Club Liability:</strong> I understand boxing is a contact sport with inherent risks. Lion Heart Boxing Club, Coach Pravin Gohil, and staff shall not be held responsible or liable for any injury, accident, or loss of personal belongings during training, sparring, or transit.
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingRules"
            checked={form.undertakingRules}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>3. Strict Discipline &amp; Conduct:</strong> I agree to follow strict discipline, punctuality, protective gear rules, and coach instructions at all times. Misconduct or unsafe behavior may result in suspension without fee refund.
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingEmergency"
            checked={form.undertakingEmergency}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>4. Emergency Care &amp; Cost:</strong> In case of a medical emergency, I authorize the club to arrange first aid or hospital care, and I accept full financial responsibility for any medical expenses incurred.
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingFees"
            checked={form.undertakingFees}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>5. Fee Policy:</strong> I understand entry fee (₹500) and monthly training fees (₹1,000) are non-refundable and non-transferable, and must be paid on time each month.
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingMedia"
            checked={form.undertakingMedia}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>6. Photos &amp; Club Records:</strong> I consent to training photos/videos and attendance records being used for official club documentation, ID verification, and social updates.
          </span>
        </label>

        <label className="flex items-start gap-2.5 text-xs text-zinc-900 cursor-pointer">
          <input
            type="checkbox"
            name="undertakingConduct"
            checked={form.undertakingConduct}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-[#C8102E]"
          />
          <span>
            <strong>7. Zero-Tolerance Co-Ed Respect:</strong> I accept zero tolerance for bullying, unsportsmanlike sparring outside drills, or disrespect toward coaches, peers, or gym property.
          </span>
        </label>

        {errors.undertaking && (
          <p className="text-xs font-bold text-[#C8102E]">{errors.undertaking}</p>
        )}
      </div>

      <button type="submit" className={BTN_TACTILE_RED}>
        <span>Save Athlete Profile &amp; Generate LHBC ID</span>
        <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-black/20">&rarr;</span>
      </button>
    </form>
  );
};

export default BoxerEntryForm;