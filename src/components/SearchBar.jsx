import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({ onSearch, isLoading }) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleClear = () => {
    setQuery('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full relative mb-6 group transition-all duration-300"
    >
      <div className="relative w-full flex items-center bg-white/15 border border-white/20 backdrop-blur-xl rounded-2xl p-1.5 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#38BDF8]/40 focus-within:border-[#38BDF8]/50">
        
        {/* Search Icon / Loading Spinner */}
        <div className="pl-3.5 pr-2.5 text-[#CBD5E1]">
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-[#38BDF8] border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Search size={20} className="group-focus-within:text-white transition-colors" />
          )}
        </div>

        {/* Search Input Field */}
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city (e.g. New York, London, Tokyo...)"
          className="w-full py-2.5 bg-transparent border-0 outline-none text-white placeholder-[#CBD5E1] text-sm md:text-base font-medium"
        />

        {/* Clear Button */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1.5 rounded-lg text-[#CBD5E1] hover:text-white hover:bg-white/10 transition-colors mr-2 cursor-pointer"
            aria-label="Clear search input"
          >
            <X size={16} />
          </button>
        )}

        {/* Submit Search Button */}
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="px-6 py-2.5 bg-gradient-to-r from-[#38BDF8] to-[#6366F1] search-btn-glow text-white font-bold text-sm rounded-xl active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all duration-200 cursor-pointer shadow-md"
        >
          Search
        </button>
      </div>
    </form>
  );
}
