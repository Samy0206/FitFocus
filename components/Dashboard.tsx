
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { UserProfile, FoodEntry, WaterEntry, ExerciseEntry, MeasurementEntry, CaffeineEntry } from '../types';
import { db } from '../services/db';
import { searchProducts, analyzeFoodImage, getDailyCoachTip } from '../services/geminiService';
import { 
  Home, Activity, MessageSquare, Users, User, Plus, Search, 
  Droplets, Coffee, Flame, Trophy, TrendingUp, Camera, 
  ChevronRight, ChevronDown, Trash2, CheckCircle2, Info, Sparkles, 
  PieChart as PieIcon, Dumbbell, History, Leaf, Clock, Heart, 
  Star, Target, Zap, Utensils, X // Added Utensils and X to imports
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import Settings from './Settings';
import AIChatAssistant from './AIChatAssistant';

const TABS = ['Home', 'Diary', 'AI', 'Social', 'Me'];

const Dashboard: React.FC<{ profile: UserProfile; onUpdate: (p: UserProfile) => void }> = ({ profile, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('Home');
  const [foodLogs, setFoodLogs] = useState<FoodEntry[]>([]);
  const [waterLogs, setWaterLogs] = useState<WaterEntry[]>([]);
  const [caffeineLogs, setCaffeineLogs] = useState<CaffeineEntry[]>([]);
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseEntry[]>([]);
  const [weightLogs, setWeightLogs] = useState<MeasurementEntry[]>([]);
  
  const [coachTip, setCoachTip] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [isCamera, setIsCamera] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Stats
  const calorieGoal = profile.manualCalorieGoal || 2000;
  const consumed = useMemo(() => foodLogs.filter(e => new Date(e.timestamp).toDateString() === new Date().toDateString()).reduce((a, b) => a + b.calories, 0), [foodLogs]);
  const burned = useMemo(() => exerciseLogs.filter(e => new Date(e.timestamp).toDateString() === new Date().toDateString()).reduce((a, b) => a + b.caloriesBurned, 0), [exerciseLogs]);
  const netCalories = consumed - burned;
  const remaining = calorieGoal - netCalories;
  
  const waterConsumed = useMemo(() => waterLogs.filter(e => new Date(e.timestamp).toDateString() === new Date().toDateString()).reduce((a, b) => a + b.amount, 0), [waterLogs]);
  const caffeineConsumed = useMemo(() => caffeineLogs.filter(e => new Date(e.timestamp).toDateString() === new Date().toDateString()).reduce((a, b) => a + b.amount, 0), [caffeineLogs]);

  useEffect(() => {
    setFoodLogs(db.getFoodLogs());
    setWaterLogs(db.getWaterLogs());
    setCaffeineLogs(db.getCaffeineLogs());
    setExerciseLogs(db.getExerciseLogs());
    setWeightLogs(db.getWeightLogs());
    getDailyCoachTip(profile, null).then(setCoachTip);
  }, [profile]);

  const addFood = (res: any) => {
    const entry: FoodEntry = { ...res, id: Math.random().toString(36).substr(2, 9), timestamp: Date.now(), mealType: 'Snack' };
    db.saveFood(entry);
    setFoodLogs([entry, ...foodLogs]);
    setQuery('');
    setSearchResults([]);
  };

  const handleSearch = async (val: string) => {
    setQuery(val);
    if (val.length < 3) return setSearchResults([]);
    setIsSearching(true);
    const results = await searchProducts(val);
    setSearchResults(results);
    setIsSearching(false);
  };

  const renderHome = () => (
    <div className="space-y-6 pb-20 animate-in fade-in duration-500">
      {/* Daily Coach Tip */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-[2.5rem] text-white shadow-2xl shadow-blue-100 flex items-start gap-4">
        <div className="p-3 bg-white/20 rounded-2xl"><Sparkles size={24} /></div>
        <div>
          <h4 className="font-black italic text-xs tracking-[0.2em] opacity-60 uppercase mb-1">Coach Insight</h4>
          <p className="font-bold text-sm leading-relaxed">{coachTip || 'Lade Weisheiten...'}</p>
        </div>
      </div>

      {/* Main Ring Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[3rem] border border-slate-50 shadow-sm flex flex-col items-center">
          <div className="w-56 h-56 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie 
                  data={[{v: consumed, c: '#3b82f6'}, {v: Math.max(0, remaining), c: '#f1f5f9'}]} 
                  cx="50%" cy="50%" innerRadius={75} outerRadius={95} paddingAngle={5} dataKey="v" stroke="none" startAngle={90} endAngle={450}
                >
                  <Cell fill="#3b82f6" />
                  <Cell fill="#f1f5f9" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black tracking-tighter text-slate-800">{remaining}</span>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kcal Offen</span>
            </div>
          </div>
          <div className="flex w-full mt-6 justify-between items-center text-center">
             <div><p className="text-[10px] font-black text-slate-300 uppercase">Essen</p><p className="font-bold">{consumed}</p></div>
             <div className="w-px h-8 bg-slate-100" />
             <div><p className="text-[10px] font-black text-slate-300 uppercase">Training</p><p className="font-bold text-emerald-500">+{burned}</p></div>
             <div className="w-px h-8 bg-slate-100" />
             <div><p className="text-[10px] font-black text-slate-300 uppercase">Ziel</p><p className="font-bold">{calorieGoal}</p></div>
          </div>
        </div>

        {/* Dynamic Widgets */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-50 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <Droplets className="text-blue-500" size={24} />
              <span className="text-[10px] font-black text-blue-500">{((waterConsumed/profile.waterGoal)*100).toFixed(0)}%</span>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800">{waterConsumed}ml</p>
              <p className="text-[10px] font-black text-slate-400 uppercase">Wasser</p>
            </div>
            <button onClick={() => { db.saveWater({amount: 250, timestamp: Date.now()}); setWaterLogs(db.getWaterLogs()); }} className="mt-3 py-2 bg-blue-50 text-blue-600 rounded-xl font-bold text-xs">+</button>
          </div>

          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-50 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <Coffee className="text-amber-700" size={24} />
              <span className="text-[10px] font-black text-amber-700">{caffeineConsumed}mg</span>
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800">{caffeineConsumed}mg</p>
              <p className="text-[10px] font-black text-slate-400 uppercase">Koffein</p>
            </div>
            <button onClick={() => { db.saveCaffeine({amount: 80, timestamp: Date.now()}); setCaffeineLogs(db.getCaffeineLogs()); }} className="mt-3 py-2 bg-amber-50 text-amber-700 rounded-xl font-bold text-xs">Espresso</button>
          </div>
          
          <div className="col-span-2 bg-white p-6 rounded-[2.5rem] border border-slate-50 flex items-center justify-between">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-500"><Flame size={24} /></div>
               <div>
                 <p className="text-lg font-black text-slate-800">{profile.streak} Tage</p>
                 <p className="text-[10px] font-black text-slate-400 uppercase">Streak 🔥</p>
               </div>
             </div>
             <div className="text-right">
               <p className="text-xs font-bold text-slate-400">Level {profile.level}</p>
               <div className="w-24 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                 <div className="h-full bg-orange-500" style={{width: `${profile.xp % 100}%`}} />
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {['Frühstück', 'Mittagessen', 'Abendessen', 'Snack'].map(type => (
          <button key={type} onClick={() => setActiveTab('Diary')} className="shrink-0 px-6 py-4 bg-white border border-slate-50 rounded-[2rem] shadow-sm flex items-center gap-3 hover:scale-105 transition-all">
            <Plus className="text-blue-600" size={18} />
            <span className="font-bold text-sm text-slate-700">{type}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const renderDiary = () => (
    <div className="space-y-6 pb-20 animate-in slide-in-from-right-10 duration-500">
      <div className="bg-white p-8 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-50 space-y-6">
        <h3 className="font-black text-slate-800 flex items-center gap-2 italic uppercase tracking-widest text-sm">
          <Search size={18} className="text-blue-600" /> Million-Product Search
        </h3>
        <div className="relative">
          <input 
            type="text" className="w-full p-5 bg-slate-50 rounded-2xl font-bold border-none outline-none focus:ring-4 focus:ring-blue-100" 
            placeholder="Zutaten, Marken, Rezepte..." value={query} onChange={e => handleSearch(e.target.value)} 
          />
          {isSearching && <div className="absolute right-5 top-5"><Zap className="animate-pulse text-blue-500" size={20} /></div>}
        </div>
        {searchResults.length > 0 && (
          <div className="divide-y divide-slate-50 border border-slate-50 rounded-3xl overflow-hidden animate-in fade-in zoom-in-95">
            {searchResults.map((res, i) => (
              <button key={i} onClick={() => addFood(res)} className="w-full p-5 flex justify-between items-center bg-white hover:bg-blue-50 transition-all group">
                 <div>
                   <p className="font-black text-slate-800 text-left group-hover:text-blue-600">{res.name}</p>
                   <p className="text-[10px] font-black text-slate-400 uppercase text-left">{res.brand || 'Datenbank'}</p>
                 </div>
                 <span className="font-black text-slate-700">{res.calories} kcal</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between px-4">
           <h3 className="font-black text-slate-800 uppercase italic tracking-widest text-xs">Heutige Logs</h3>
           <History size={16} className="text-slate-300" />
        </div>
        {foodLogs.length === 0 ? (
          <div className="bg-slate-50/50 border-2 border-dashed border-slate-100 p-16 rounded-[3rem] text-center text-slate-300 italic">Noch keine Einträge heute.</div>
        ) : (
          foodLogs.map(log => (
            <div key={log.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-50 shadow-sm flex justify-between items-center group">
               <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600"><Utensils size={20} /></div>
                 <div>
                   <h4 className="font-bold text-slate-800">{log.name}</h4>
                   <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{log.brand || 'FitFocus'}</p>
                 </div>
               </div>
               <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xl font-black text-slate-800">{log.calories}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">kcal</p>
                  </div>
                  <button onClick={() => { db.deleteFood(log.id); setFoodLogs(db.getFoodLogs()); }} className="p-2 text-slate-200 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16}/></button>
               </div>
            </div>
          ))
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-8">
        {/* Top User Bar */}
        <div className="flex justify-between items-center mb-8 px-2">
           <div>
             <h2 className="text-2xl font-black italic tracking-tighter uppercase text-slate-800">{activeTab}</h2>
             <p className="text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase">FitFocus Elite v3.0</p>
           </div>
           <div className="flex gap-3">
             <button onClick={() => setIsCamera(!isCamera)} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center hover:scale-110 transition-all"><Camera size={20} className="text-slate-600"/></button>
             <button onClick={() => setShowSettings(true)} className="w-12 h-12 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center hover:scale-110 transition-all"><User size={20} className="text-slate-600"/></button>
           </div>
        </div>

        {activeTab === 'Home' && renderHome()}
        {activeTab === 'Diary' && renderDiary()}
        {activeTab === 'AI' && <div className="text-center py-20 italic text-slate-400 animate-pulse">Lade AI Coaching Module...</div>}
        {activeTab === 'Social' && <div className="text-center py-20 italic text-slate-400">Verbinde mit FitFocus Community...</div>}
        {activeTab === 'Me' && <div className="text-center py-20 italic text-slate-400">Analysiere Fortschritte...</div>}
      </div>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-2xl border-t border-slate-100 px-6 py-4 z-[100]">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {TABS.map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)} 
              className={`flex flex-col items-center gap-1 transition-all ${activeTab === tab ? 'text-blue-600 scale-110' : 'text-slate-300'}`}
            >
              {tab === 'Home' && <Home size={22} />}
              {tab === 'Diary' && <Activity size={22} />}
              {tab === 'AI' && <Zap size={22} />}
              {tab === 'Social' && <Users size={22} />}
              {tab === 'Me' && <User size={22} />}
              <span className="text-[9px] font-black uppercase tracking-widest">{tab}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Overlays */}
      {showSettings && <Settings profile={profile} onUpdate={onUpdate} onClose={() => setShowSettings(false)} />}
      <AIChatAssistant profile={profile} />
      
      {isCamera && (
        <div className="fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center animate-in zoom-in-95">
           <div className="relative w-full aspect-square md:w-96 rounded-[3rem] overflow-hidden border-4 border-white/20">
             <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
             <div className="absolute inset-0 border-[40px] border-black/40 pointer-events-none" />
           </div>
           <div className="mt-12 flex gap-6">
             <button onClick={() => setIsCamera(false)} className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-white"><X size={24} /></button>
             <button className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-2xl shadow-blue-500/40"><Camera size={32}/></button>
           </div>
           <p className="mt-8 text-white/40 text-[10px] font-black uppercase tracking-widest">AI Scanner aktiv</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
