import { useEffect, useState } from 'react';
import sonivoLogo from '@/assets/sonivo-logo.png';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 300);
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        background: 'radial-gradient(ellipse at center, hsl(270 60% 15%) 0%, hsl(270 100% 8%) 70%)'
      }}
    >
      <div className="splash-fade flex flex-col items-center">
        <img 
          src={sonivoLogo} 
          alt="SONIVO" 
          className="w-48 h-48 object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
};

export default SplashScreen;
