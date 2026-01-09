
import React, { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedProfile = localStorage.getItem('fitfocus_profile');
    const authSession = localStorage.getItem('fitfocus_auth');
    
    if (authSession) {
      setIsAuthenticated(true);
      if (savedProfile) {
        setProfile(JSON.parse(savedProfile));
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    localStorage.setItem('fitfocus_auth', email);
  };

  const handleOnboardingComplete = (newProfile: UserProfile) => {
    setProfile(newProfile);
    localStorage.setItem('fitfocus_profile', JSON.stringify(newProfile));
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
    localStorage.setItem('fitfocus_profile', JSON.stringify(updatedProfile));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100">
      {!profile ? (
        <Onboarding onComplete={handleOnboardingComplete} />
      ) : (
        <Dashboard profile={profile} onUpdate={handleUpdateProfile} />
      )}
    </div>
  );
};

export default App;
