import React, { useState, useEffect, useCallback } from 'react';
import SplashScreen from './components/SplashScreen';
import RegistrationScreen from './components/RegistrationScreen';
import LocationPermissionScreen from './components/LocationPermissionScreen';
import Dashboard from './components/Dashboard';
import { User } from './types';

type AppScreen = 'splash' | 'register' | 'location' | 'dashboard';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [locationAllowed, setLocationAllowed] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('goDropUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleAnimationComplete = useCallback(() => {
    if (user) {
      setScreen('location');
    } else {
      setScreen('register');
    }
  }, [user]);

  const handleRegistrationSuccess = useCallback((registeredUser: User) => {
    setUser(registeredUser);
    localStorage.setItem('goDropUser', JSON.stringify(registeredUser));
    setScreen('location');
  }, []);

  const handleLocationPermissionGranted = useCallback(() => {
    setLocationAllowed(true);
    setScreen('dashboard');
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return <SplashScreen onAnimationComplete={handleAnimationComplete} />;
      case 'register':
        return <RegistrationScreen onRegister={handleRegistrationSuccess} />;
      case 'location':
        return <LocationPermissionScreen onAllow={handleLocationPermissionGranted} />;
      case 'dashboard':
        return user && locationAllowed ? <Dashboard user={user} /> : null;
      default:
        return <SplashScreen onAnimationComplete={handleAnimationComplete} />;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 text-gray-800 font-sans">
      {renderScreen()}
    </div>
  );
};

export default App;