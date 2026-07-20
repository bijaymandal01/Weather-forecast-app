import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-auto py-6 px-6 glass-panel rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 text-center select-none text-[11px] md:text-xs font-semibold text-[#CBD5E1]">
      <div>
        <p>© {currentYear} Weather Forecasting App. All rights reserved.</p>
      </div>
      <div className="flex items-center gap-1.5">
        <span>Powered by</span>
        <a 
          href="https://openweathermap.org/api" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#38BDF8] hover:underline hover:text-white transition-colors"
        >
          OpenWeatherMap API
        </a>
        <span>&</span>
        <a 
          href="https://tailwindcss.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-[#38BDF8] hover:underline hover:text-white transition-colors"
        >
          Tailwind CSS
        </a>
      </div>
    </footer>
  );
}
