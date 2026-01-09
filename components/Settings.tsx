
import React from 'react';
import { UserProfile, Gender, ActivityLevel, Goal, DietType } from '../types';
import { X, Save, User, Target, Shield, Bell, Heart, LogOut, ChevronRight, Share2, FileDown } from 'lucide-react';
import { db } from '../services/db';

interface SettingsProps { profile: UserProfile; onUpdate: (p: UserProfile) => void; onClose: () => void; }

const Settings: React.FC<SettingsProps> = ({ profile, onUpdate, onClose }) => {
  const [local, setLocal] = React.useState(profile);

  const handleLogout = () => {
    db.clearAll();
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xl z-[500] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[3.5rem] shadow-2xl flex flex-col">
        <div className="sticky top-0 bg-white/90 backdrop-blur-md p-8 border-b border-slate-50 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black italic tracking-tighter flex items-center gap-3">
             EINSTELLUNGEN
          </h2>
          <button onClick={onClose} className="p-3 hover:bg-slate-50 rounded-full transition-colors"><X /></button>
        </div>

        <div className="p-10 space-y-12 pb-20">
          {/* Section: Profile */}
          <section className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] flex items-center gap-2"><User size={14}/> Mein Profil</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input className="p-5 bg-slate-50 rounded-2xl font-bold border-none outline-none" value={local.name} onChange={e => setLocal({...local, name: e.target.value})} placeholder="Name" />
              <input className="p-5 bg-slate-50 rounded-2xl font-bold border-none outline-none opacity-50" value={local.email} disabled />
            </div>
          </section>

          {/* Section: Body */}
          <section className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] flex items-center gap-2"><Heart size={14}/> Körperdaten</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {['weight', 'height', 'age'].map(k => (
                 <div key={k} className="space-y-1">
                   <label className="text-[9px] font-black text-slate-400 uppercase ml-2">{k === 'weight' ? 'Gewicht' : k === 'height' ? 'Größe' : 'Alter'}</label>
                   <input type="number" className="w-full p-4 bg-slate-50 rounded-2xl font-bold" value={(local as any)[k]} onChange={e => setLocal({...local, [k]: parseFloat(e.target.value)})} />
                 </div>
               ))}
            </div>
          </section>

          {/* Section: Advanced */}
          <section className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] flex items-center gap-2"><Target size={14}/> Ziele & Diät</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <select className="p-5 bg-slate-50 rounded-2xl font-bold appearance-none" value={local.dietPreference} onChange={e => setLocal({...local, dietPreference: e.target.value as DietType})}>
                 {Object.values(DietType).map(d => <option key={d} value={d}>{d}</option>)}
               </select>
               <select className="p-5 bg-slate-50 rounded-2xl font-bold appearance-none" value={local.goal} onChange={e => setLocal({...local, goal: e.target.value as Goal})}>
                 {Object.values(Goal).map(g => <option key={g} value={g}>{g}</option>)}
               </select>
            </div>
          </section>

          {/* Section: Data & Privacy */}
          <section className="space-y-4">
             <button className="w-full p-6 bg-slate-50 rounded-[2rem] flex items-center justify-between group hover:bg-slate-100 transition-all">
                <div className="flex items-center gap-4">
                  <FileDown className="text-slate-400" />
                  <span className="font-bold text-slate-700">Daten exportieren (CSV/JSON)</span>
                </div>
                <ChevronRight size={18} className="text-slate-300" />
             </button>
             <button className="w-full p-6 bg-slate-50 rounded-[2rem] flex items-center justify-between group hover:bg-slate-100 transition-all">
                <div className="flex items-center gap-4">
                  <Shield className="text-slate-400" />
                  <span className="font-bold text-slate-700">Datenschutz & Cookies</span>
                </div>
                <ChevronRight size={18} className="text-slate-300" />
             </button>
             <button onClick={handleLogout} className="w-full p-6 bg-red-50 rounded-[2rem] flex items-center justify-between group hover:bg-red-100 transition-all">
                <div className="flex items-center gap-4">
                  <LogOut className="text-red-500" />
                  <span className="font-bold text-red-600">Abmelden & Daten löschen</span>
                </div>
             </button>
          </section>
        </div>

        <div className="p-8 border-t bg-white/90 backdrop-blur-xl sticky bottom-0 flex gap-4">
          <button onClick={onClose} className="flex-1 py-5 bg-slate-100 text-slate-400 font-black rounded-3xl uppercase tracking-widest text-xs italic">Zurück</button>
          <button onClick={() => { onUpdate(local); onClose(); }} className="flex-[2] py-5 bg-blue-600 text-white font-black rounded-3xl uppercase tracking-widest text-xs italic shadow-2xl shadow-blue-200">ÄNDERUNGEN SPEICHERN</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
