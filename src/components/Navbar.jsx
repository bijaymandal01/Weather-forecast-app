import React from 'react';
import { Sun, Moon, CloudSun } from 'lucide-react';

export default function Navbar({ isDarkMode, toggleTheme }) {
  return (
    <header className="w-full py-4 px-6 md:px-8 mb-6 glass-panel rounded-2xl flex items-center justify-between transition-all duration-300 select-none">
      {/* Brand Logo and Title */}
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-tr from-[#38BDF8] to-[#6366F1] rounded-xl text-white shadow-md shadow-sky-500/10 animate-pulse">
          <CloudSun size={28} className="stroke-[2]" />
        </div>
        <div>
          <h1 className="font-display font-bold text-xl md:text-2xl text-white leading-none">
            Weather Forecasting App
          </h1>
          <p className="text-[10px] md:text-xs font-medium tracking-wide text-[#CBD5E1] uppercase mt-1">
            Real-time Insights & Forecasts
          </p>
        </div>
      </div>

      {/* Light / Dark Mode Toggle Button */}
      <button
        onClick={toggleTheme}
        className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/15 text-[#CBD5E1] hover:text-white shadow-sm active:scale-95 transition-all duration-200 cursor-pointer"
        aria-label="Toggle dark mode"
      >
        {isDarkMode ? (
          <Sun size={20} className="text-[#FDB813]" />
        ) : (
          <Moon size={20} className="text-[#CBD5E1]" />
        )}
      </button>
    </header>
  );
}
