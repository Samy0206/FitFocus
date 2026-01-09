
import React, { useState } from 'react';
import { UserProfile, Gender, ActivityLevel, Goal, DietType } from '../types';
import { suggestCalorieGoal } from '../utils/calculations';
import { ChevronRight, Check } from 'lucide-react';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    gender: Gender.MALE,
    activityLevel: ActivityLevel.SEDENTARY,
    goal: Goal.LOSE_WEIGHT,
    dietPreference: DietType.EVERYTHING,
    weight: 75,
    height: 175,
    age: 25,
    targetWeight: 70,
    waterGoal: 2500,
    mealFrequency: 3,
    // Fix: Added missing privateProfile property to preferences
    preferences: { notifications: true, metricUnits: true, darkMode: false, syncHealth: false, privateProfile: false }
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleFinish = () => {
    const finalProfile = profile as UserProfile;
    if (!finalProfile.manualCalorieGoal) {
      finalProfile.manualCalorieGoal = suggestCalorieGoal(finalProfile);
    }
    onComplete(finalProfile);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white mb-8 shadow-2xl shadow-blue-200">
              <span className="text-3xl font-black italic">FF</span>
            </div>
            <h2 className="text-4xl font-black text-slate-800 leading-tight">STARTE DEINE REISE. 👋</h2>
            <p className="text-slate-500 font-medium">Wie dürfen wir dich nennen?</p>
            <input type="text" className="w-full p-5 bg-slate-50 rounded-2xl border-none outline-none focus:ring-4 focus:ring-blue-100 text-lg font-bold"
              placeholder="Dein Name" value={profile.name || ''} onChange={e => setProfile({ ...profile, name: e.target.value })} />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tighter italic">Basis-Daten</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Alter</label>
                <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={profile.age} onChange={e => setProfile({ ...profile, age: parseInt(e.target.value) })} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Geschlecht</label>
                <select className="w-full p-4 bg-slate-50 rounded-2xl font-bold appearance-none" value={profile.gender} onChange={e => setProfile({ ...profile, gender: e.target.value as Gender })}>
                  {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Größe (cm)</label>
                <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={profile.height} onChange={e => setProfile({ ...profile, height: parseInt(e.target.value) })} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Gewicht (kg)</label>
                <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={profile.weight} onChange={e => setProfile({ ...profile, weight: parseFloat(e.target.value) })} />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-800 italic uppercase">Lifestyle</h2>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Aktivitätslevel</label>
                <select className="w-full p-4 bg-slate-50 rounded-2xl font-bold appearance-none" value={profile.activityLevel} onChange={e => setProfile({ ...profile, activityLevel: e.target.value as ActivityLevel })}>
                  {Object.values(ActivityLevel).map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ernährungsform</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.values(DietType).map(d => (
                    <button key={d} onClick={() => setProfile({...profile, dietPreference: d})} className={`p-3 rounded-2xl text-xs font-bold border-2 transition-all ${profile.dietPreference === d ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-400 border-slate-50'}`}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-slate-800 italic uppercase">Das Ziel</h2>
            <div className="flex flex-col gap-3">
              {Object.values(Goal).map(g => (
                <button key={g} onClick={() => setProfile({ ...profile, goal: g })} className={`p-5 rounded-3xl text-left flex justify-between items-center transition-all ${profile.goal === g ? 'bg-blue-600 text-white shadow-xl scale-[1.02]' : 'bg-slate-50 text-slate-500'}`}>
                  <span className="font-black italic uppercase tracking-widest">{g}</span>
                  {profile.goal === g && <Check size={20} />}
                </button>
              ))}
            </div>
            {profile.goal !== Goal.MAINTAIN && (
              <div className="pt-4 space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Wunschgewicht (kg)</label>
                <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={profile.targetWeight} onChange={e => setProfile({ ...profile, targetWeight: parseFloat(e.target.value) })} />
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-100">
      <div className="max-w-md w-full bg-white rounded-[3.5rem] shadow-2xl p-10 border border-slate-200/50">
        <div className="mb-12 flex justify-between items-center">
           <div className="flex gap-1.5">
              {[1, 2, 3, 4].map(s => <div key={s} className={`h-1.5 w-6 rounded-full transition-all ${step >= s ? 'bg-blue-600' : 'bg-slate-100'}`} />)}
           </div>
           <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">{step} / 4</span>
        </div>

        <div className="min-h-[300px]">{renderStep()}</div>

        <div className="mt-12 flex gap-4">
          {step > 1 && (
            <button onClick={prevStep} className="flex-1 py-5 px-6 rounded-3xl font-bold text-slate-400 bg-slate-50 hover:bg-slate-100 transition-all">Zurück</button>
          )}
          <button onClick={step === 4 ? handleFinish : nextStep} disabled={step === 1 && !profile.name} className="flex-[2] py-5 px-6 rounded-3xl font-black text-white bg-blue-600 hover:bg-blue-700 shadow-2xl shadow-blue-200 transition-all flex items-center justify-center gap-3 italic uppercase tracking-widest">
            {step === 4 ? 'START' : 'WEITER'} <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
