'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
      
      <div className="absolute top-[-5%] left-[-10%] w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>

      <div className="flex flex-col items-center justify-center animate-pulse z-10">
        
        <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-full shadow-2xl flex items-center justify-center mb-8 relative transform hover:scale-105 transition-transform duration-500">
          <span className="text-6xl md:text-7xl font-serif text-transparent bg-clip-text bg-gradient-to-br from-[#2AA8EA] to-[#AF50FD] mt-2">
            O
          </span>
          <span className="absolute top-6 right-6 md:top-8 md:right-8 text-[#AF50FD] text-xl md:text-3xl">✦</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-[0.3em] text-white mb-3 drop-shadow-lg">
          OUTFIT
        </h1>
        
        <p className="text-white text-opacity-90 text-sm md:text-lg font-light tracking-[0.2em] drop-shadow-sm uppercase">
          Let's Fashion talks
        </p>
        
      </div>

    </div>
  );
}