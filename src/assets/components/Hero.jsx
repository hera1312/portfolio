import React from 'react';

function Hero() {
 
  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-transparent">
      

      <div className="text-center px-4 z-10">
        <h1 className="text-white text-5xl md:text-7xl font-bold font-helvetica tracking-tight drop-shadow-2xl">
          Design 4 Life
        </h1>
        <p className="text-slate-300 mt-4 text-lg md:text-xl font-light drop-shadow-md">
          "Nothing great in the world has ever been accomplished without passion." <br /> Georg Wilhelm Friedrich Hegel
        </p>
      </div>

    </section>
  );
}

export default Hero;