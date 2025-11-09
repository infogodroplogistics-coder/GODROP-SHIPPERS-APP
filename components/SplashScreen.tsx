import React, { useEffect, useState } from 'react';
import { GoDropLogo } from './icons';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationComplete }) => {
  const [animationState, setAnimationState] = useState('dropping');

  useEffect(() => {
    const timeouts = [
      setTimeout(() => setAnimationState('zooming-in'), 1000), // Drop finishes, start zoom-in
      setTimeout(() => setAnimationState('zooming-out'), 2500), // Zoom-in finishes, start zoom-out
      setTimeout(() => setAnimationState('finished'), 3500), // Zoom-out finishes
      setTimeout(onAnimationComplete, 4000), // Fade out and callback
    ];

    return () => timeouts.forEach(clearTimeout);
  }, [onAnimationComplete]);

  const getAnimationClasses = () => {
    switch (animationState) {
      case 'dropping':
        return 'opacity-0 -translate-y-20';
      case 'zooming-in':
        return 'opacity-100 translate-y-0 scale-125';
      case 'zooming-out':
        return 'opacity-100 translate-y-0 scale-100';
      case 'finished':
        return 'opacity-0 translate-y-0 scale-100';
      default:
        return '';
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className={`transition-all duration-1000 ease-in-out transform ${getAnimationClasses()}`}>
        <GoDropLogo className="w-64 h-auto" />
      </div>
    </div>
  );
};

export default SplashScreen;