import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import WeeklyForecast from './components/WeeklyForecast';
import RecentSearches from './components/RecentSearches';
import Footer from './components/Footer';
import { fetchWeatherData } from './utils/api';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // 1. Cache history searches state
  const [searches, setSearches] = useState(() => {
    const cached = localStorage.getItem('recent_weather_searches');
    return cached ? JSON.parse(cached) : [];
  });

  // 2. Light / Dark mode theme state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const cachedTheme = localStorage.getItem('weather_theme');
    if (cachedTheme) return cachedTheme === 'dark';
    // Fall back to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Effect to toggle classes on HTML root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('weather_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('weather_theme', 'light');
    }
  }, [isDarkMode]);

  // Synchronize search history with LocalStorage
  useEffect(() => {
    localStorage.setItem('recent_weather_searches', JSON.stringify(searches));
  }, [searches]);

  // 3. Load default city on mount
  useEffect(() => {
    const initialCity = searches.length > 0 ? searches[0] : 'London';
    handleSearch(initialCity);
  }, []);

  // Main search coordinator
  const handleSearch = async (searchCity) => {
    if (!searchCity || searchCity.trim() === '') return;
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherData(searchCity);
      setWeatherData(data);
      setCity(data.city);

      // Add to search history if success, capping at 6 items, preventing duplicates
      setSearches((prev) => {
        const cleanedCity = data.city.trim();
        const filtered = prev.filter((item) => item.toLowerCase() !== cleanedCity.toLowerCase());
        return [cleanedCity, ...filtered].slice(0, 6);
      });
    } catch (err) {
      setError(err.message || 'City not found. Please try a valid location.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearSearches = () => {
    setSearches([]);
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Determine premium gradient background based on weather state and theme
  const getBackgroundClass = () => {
    if (isDarkMode) {
      // High contrast deep navy background for dark mode
      return 'bg-gradient-to-br from-[#0B0F19] via-[#0F172A] to-[#1E293B]';
    }

    if (!weatherData || isLoading) {
      // Premium Default Gradient: #0F172A -> #1E3A8A -> #38BDF8
      return 'bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#38BDF8]';
    }

    const cond = weatherData.current.condition;
    switch (cond) {
      case 'Sunny':
        return 'bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#38BDF8]';
      case 'Rainy':
        return 'bg-gradient-to-br from-[#0B0F19] via-[#1D2A4A] to-[#60A5FA]';
      case 'Snowy':
        return 'bg-gradient-to-br from-[#0E1726] via-[#1E293B] to-[#94A3B8]';
      case 'Cloudy':
        return 'bg-gradient-to-br from-[#0F172A] via-[#1F2937] to-[#6B7280]';
      default:
        return 'bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#38BDF8]';
    }
  };

  return (
    <div className={`min-h-screen ${getBackgroundClass()} transition-all duration-700 ease-in-out relative py-8 px-4 sm:px-6 lg:px-8 flex flex-col`}>
      {/* Visual Ambient Blur Blobs */}
      <div className="absolute top-1/4 left-10 md:left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-indigo-500/10 dark:bg-sky-500/5 blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-[250px] md:w-[500px] h-[250px] md:h-[500px] rounded-full bg-violet-500/10 dark:bg-indigo-500/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-6xl w-full mx-auto flex flex-col flex-1 relative z-10">
        
        {/* Navbar */}
        <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

        {/* Search Input Bar */}
        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {/* Error Display Card */}
        {error && (
          <div className="w-full bg-rose-950/20 border border-rose-500/30 rounded-3xl p-5 mb-6 flex items-start gap-4 animate-shake backdrop-blur-xl">
            <div className="p-2.5 bg-rose-500/15 text-rose-400 rounded-xl mt-0.5 border border-rose-500/20">
              <AlertCircle size={22} />
            </div>
            <div className="flex-1">
              <h4 className="font-display font-bold text-base text-rose-300">Search Failed</h4>
              <p className="text-sm font-medium text-[#CBD5E1] mt-1">{error}</p>
              <button
                onClick={() => handleSearch(city || 'London')}
                className="mt-3 flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-400 hover:to-rose-500 text-white font-bold text-xs rounded-xl shadow-md transition-all duration-200 cursor-pointer"
              >
                <RefreshCw size={12} />
                <span>Retry Last Search</span>
              </button>
            </div>
          </div>
        )}

        {/* Main Dashboard Layout */}
        <div className="flex-1">
          {isLoading ? (
            <LoadingSkeleton />
          ) : (
            weatherData && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-fade-in">
                
                {/* Left Column (Current Weather & Hourly Forecast) */}
                <div className="lg:col-span-2 flex flex-col">
                  <CurrentWeather weatherData={weatherData} />
                  <HourlyForecast hourlyData={weatherData.hourly} />
                </div>

                {/* Right Column (Recent Searches & Weekly 5-day Forecast) */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                  {searches.length > 0 && (
                    <RecentSearches
                      searches={searches}
                      onSelectSearch={handleSearch}
                      onClearSearches={handleClearSearches}
                    />
                  )}
                  <WeeklyForecast weeklyData={weatherData.weekly} />
                </div>

              </div>
            )
          )}
        </div>

        {/* Footer */}
        <Footer />

      </div>
    </div>
  );
}

// Sub-component: High-fidelity loading skeleton matching the premium glass theme
function LoadingSkeleton() {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-pulse select-none">
      
      {/* Left Column Skeleton */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        
        {/* Current Weather Card Skeleton */}
        <div className="w-full glass-panel rounded-3xl p-6 md:p-8 h-[340px] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl border border-white/5"></div>
              <div className="flex flex-col gap-2">
                <div className="w-32 h-6 bg-white/10 rounded-lg"></div>
                <div className="w-20 h-4 bg-white/5 rounded-lg"></div>
              </div>
            </div>
            <div className="w-24 h-8 bg-white/10 rounded-full"></div>
          </div>
          <div className="flex justify-between items-center my-4">
            <div className="w-36 h-20 bg-white/10 rounded-2xl"></div>
            <div className="w-24 h-24 bg-white/10 rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 bg-white/5 rounded-2xl border border-white/5"></div>
            ))}
          </div>
        </div>

        {/* Hourly Cards Skeleton */}
        <div className="w-full glass-panel rounded-3xl p-6 h-[190px]">
          <div className="w-36 h-5 bg-white/10 rounded-lg mb-5"></div>
          <div className="flex gap-4 overflow-x-hidden">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex-none w-24 h-28 bg-white/5 rounded-2xl border border-white/5"></div>
            ))}
          </div>
        </div>

      </div>

      {/* Right Column Skeleton */}
      <div className="lg:col-span-1 flex flex-col gap-6">
        
        {/* Recent Searches Skeleton */}
        <div className="w-full glass-panel rounded-3xl p-5 h-[110px] flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div className="w-24 h-4 bg-white/10 rounded-lg"></div>
            <div className="w-16 h-3 bg-white/5 rounded-lg"></div>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-16 h-7 bg-white/5 rounded-lg border border-white/5"></div>
            ))}
          </div>
        </div>

        {/* Weekly Forecast Skeleton */}
        <div className="w-full glass-panel rounded-3xl p-6 h-[340px] flex flex-col justify-between">
          <div className="w-32 h-5 bg-white/10 rounded-lg mb-4"></div>
          <div className="flex flex-col gap-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-12 bg-white/5 rounded-2xl border border-white/5"></div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
