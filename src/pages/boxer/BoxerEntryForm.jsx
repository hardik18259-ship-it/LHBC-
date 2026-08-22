import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const BoxerEntryForm = ({ onComplete }) => {
  const { user, updateUserProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    dob: '',
    gender: 'Male',
    address: '',
    bloodGroup: 'O+',
    parentName: '',
    relationship: 'Father',
    emergencyContact: '',
    experienceYears: '0',
    previousClub: '',
    heightCm: '',
    weightKg: '',
    boxingStyle: 'Orthodox',
    previousMatches: '0',
    wins: '0',
    losses: '0',
    draws: '0',
    medicalHistory: '',
    trainingLimitations: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUserProfile({
      entryFormCompleted: true,
      profileDetails: formData,
      weight: formData.weightKg,
    });
    if (onComplete) onComplete();
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl border border-slate-200 shadow-md my-8">
      <div className="mb-8">
        <h2 className="text-2xl font-extrabold text-slate-900">Mandatory Boxer Entry Profile</h2>
        <p className="text-slate-500 text-sm">Please complete all steps to register for club matches and batch training.</p>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-100 h-2 rounded-full mt-4 overflow-hidden">
          <div
            className="bg-blue-900 h-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 text-lg border-b pb-2">1. Personal Identification</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Date of Birth</label>
                <input required type="date" name="dob" value={formData.dob} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm">
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Residential Address</label>
              <textarea required name="address" value={formData.address} onChange={handleChange} rows="2" className="w-full border rounded-lg p-2.5 text-sm" />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 text-lg border-b pb-2">2. Emergency & Parent Contacts</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Parent/Guardian Name</label>
              <input required type="text" name="parentName" value={formData.parentName} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Relationship</label>
                <input required type="text" name="relationship" value={formData.relationship} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Emergency Phone Number</label>
                <input required type="tel" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 text-lg border-b pb-2">3. Boxing & Physical Profile</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Height (cm)</label>
                <input required type="number" name="heightCm" value={formData.heightCm} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Weight (kg)</label>
                <input required type="number" name="weightKg" value={formData.weightKg} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Stance/Style</label>
                <select name="boxingStyle" value={formData.boxingStyle} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm">
                  <option value="Orthodox">Orthodox</option>
                  <option value="Southpaw">Southpaw</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Wins</label>
                <input type="number" name="wins" value={formData.wins} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Losses</label>
                <input type="number" name="losses" value={formData.losses} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Draws</label>
                <input type="number" name="draws" value={formData.draws} onChange={handleChange} className="w-full border rounded-lg p-2.5 text-sm" />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 text-lg border-b pb-2">4. Medical Declarations</h3>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Past Physical Injuries/Surgeries</label>
              <textarea name="medicalHistory" value={formData.medicalHistory} onChange={handleChange} placeholder="None" rows="2" className="w-full border rounded-lg p-2.5 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Current Training Restrictions</label>
              <textarea name="trainingLimitations" value={formData.trainingLimitations} onChange={handleChange} placeholder="None" rows="2" className="w-full border rounded-lg p-2.5 text-sm" />
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t">
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)} className="px-5 py-2 text-sm font-semibold border rounded-lg hover:bg-slate-50">
              Previous
            </button>
          )}
          {step < 4 ? (
            <button type="button" onClick={() => setStep(step + 1)} className="ml-auto px-6 py-2 text-sm font-semibold bg-blue-900 text-white rounded-lg hover:bg-blue-800">
              Next Step
            </button>
          ) : (
            <button type="submit" className="ml-auto px-6 py-2 text-sm font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">
              Submit & Finalize
            </button>
          )}
        </div>
      </form>
    </div>
  );
};