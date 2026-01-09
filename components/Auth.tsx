
import React, { useState } from 'react';
import { Mail, Lock, Chrome, Apple, ArrowRight, Sparkles } from 'lucide-react';

interface AuthProps {
  onLogin: (email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) onLogin(email);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[3.5rem] shadow-2xl p-10 border border-slate-100 flex flex-col">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl rotate-3">
            <Sparkles size={32} />
          </div>
          <h1 className="text-3xl font-black italic tracking-tighter text-slate-800">FITFOCUS</h1>
          <p className="text-slate-400 font-medium text-sm mt-2">Dein intelligenter Ernährungsbegleiter</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="email" 
              placeholder="E-Mail Adresse" 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-none focus:ring-4 focus:ring-blue-100 font-medium outline-none transition-all"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="password" 
              placeholder="Passwort" 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl border-none focus:ring-4 focus:ring-blue-100 font-medium outline-none transition-all"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black italic uppercase tracking-widest shadow-lg shadow-blue-200 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all">
            {mode === 'login' ? 'Anmelden' : 'Registrieren'} <ArrowRight size={20} />
          </button>
        </form>

        <div className="my-8 flex items-center gap-4 text-slate-300">
          <div className="h-px flex-1 bg-slate-100" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Oder mit</span>
          <div className="h-px flex-1 bg-slate-100" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button onClick={() => onLogin('google-user@gmail.com')} className="flex items-center justify-center gap-2 py-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-600">
            <Chrome size={20} className="text-red-500" /> Google
          </button>
          <button onClick={() => onLogin('apple-user@icloud.com')} className="flex items-center justify-center gap-2 py-4 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all font-bold text-slate-600">
            <Apple size={20} /> Apple
          </button>
        </div>

        <button 
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="mt-8 text-xs font-bold text-slate-400 hover:text-blue-600 transition-colors"
        >
          {mode === 'login' ? 'Noch kein Account? Jetzt registrieren' : 'Bereits Mitglied? Hier anmelden'}
        </button>
      </div>
    </div>
  );
};

export default Auth;
