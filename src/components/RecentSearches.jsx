import React from 'react';
import { History, Trash2, MapPin } from 'lucide-react';

export default function RecentSearches({ searches, onSelectSearch, onClearSearches }) {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="w-full glass-panel rounded-3xl p-5 mb-6 select-none hover:shadow-md transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <History size={16} className="text-[#38BDF8] stroke-[2.5]" />
          <h3 className="font-display font-semibold text-sm md:text-base text-white">
            Recent Searches
          </h3>
        </div>
        <button
          onClick={onClearSearches}
          className="flex items-center gap-1 text-[10px] md:text-xs font-semibold text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
          aria-label="Clear all recent searches"
        >
          <Trash2 size={12} />
          <span>Clear History</span>
        </button>
      </div>

      {/* Searched Cities Pills (15% sky blue bg, sky blue text) */}
      <div className="flex flex-wrap gap-2">
        {searches.map((city, index) => (
          <button
            key={index}
            onClick={() => onSelectSearch(city)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#38BDF8]/15 border border-[#38BDF8]/20 hover:border-[#38BDF8]/40 hover:bg-[#38BDF8]/25 text-[#38BDF8] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <MapPin size={10} className="text-[#38BDF8]/70" />
            <span>{city}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
