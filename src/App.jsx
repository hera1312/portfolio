import { useState, useEffect } from 'react';
import Hero from './assets/components/Hero'; 
import Section from './assets/components/Section'; 
import CV from './assets/components/CV';
import Hera from './assets/components/Hera';
import Outlaw from './assets/components/Outlaw';
import Pure from './assets/components/Pure'
import Vitrin from './assets/components/Vitrin';
import PM from './assets/components/PM';

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const blurValue = scrollY > 200 ? Math.min((scrollY - 200) / 25, 16) : 0;

  return (
    <div className="w-full min-h-screen bg-slate-950 text-white overflow-x-hidden">
      
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <img 
          src="/fonts/images/hero.jpg" 
          alt="Cinematic Background" 
          className="w-full h-full object-cover"
        />

        <div 
          className="absolute inset-0 bg-slate-950/40 transition-all duration-75"
          style={{ 
            backdropFilter: `blur(${blurValue}px)`, 
            WebkitBackdropFilter: `blur(${blurValue}px)` 
          }}
        ></div>
      </div>

      <div className="relative z-10 w-full">
        
        
        <Hero />
        <Section />
        <CV />
        <Hera />
        <Outlaw />
        <Pure />
        <Vitrin />
        <PM />
        
      

      </div>

    </div>
  );
}

export default App;