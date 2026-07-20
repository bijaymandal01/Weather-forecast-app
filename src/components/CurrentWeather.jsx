import React from 'react';
import { Thermometer, Droplets, Wind, Gauge, MapPin } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

export default function CurrentWeather({ weatherData }) {
  if (!weatherData) return null;

  const { city, country, current } = weatherData;
  const todayStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="w-full glass-panel rounded-3xl p-6 md:p-8 mb-6 flex flex-col justify-between transition-all duration-500 relative overflow-hidden select-none hover:shadow-xl group">
      
      {/* Decorative background glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#38BDF8]/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700 pointer-events-none"></div>
      
      {/* Upper Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        
        {/* City and Date Info */}
        <div className="flex items-start gap-3">
          <div className="p-2.5 bg-white/10 text-[#38BDF8] rounded-xl mt-0.5 border border-white/10">
            <MapPin size={22} className="stroke-[2]" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white leading-tight">
              {city}<span className="text-[#38BDF8] ml-1">, {country}</span>
            </h2>
            <p className="text-xs md:text-sm font-medium text-[#CBD5E1] mt-0.5">
              {todayStr}
            </p>
          </div>
        </div>

        {/* Condition Text */}
        <div className="px-4 py-1.5 bg-white/10 border border-white/15 rounded-full">
          <span className="text-xs md:text-sm font-semibold text-white capitalize">
            {current.description}
          </span>
        </div>
      </div>

      {/* Middle Section (Hero Temperature and Weather Icon) */}
      <div className="flex justify-between items-center mb-8 pr-2">
        <div className="flex flex-col">
          <div className="flex items-start">
            <span className="font-display font-extrabold text-6xl md:text-8xl text-white leading-none tracking-tighter">
              {current.temp}
            </span>
            <span className="font-display font-light text-3xl md:text-5xl text-[#38BDF8] ml-1">
              °C
            </span>
          </div>
          <span className="text-base md:text-lg font-medium text-[#CBD5E1] mt-2">
            {current.condition}
          </span>
        </div>

        {/* Floating Weather Icon */}
        <div className="animate-float p-4 bg-white/5 rounded-full">
          <WeatherIcon condition={current.condition} iconCode={current.iconCode} size={96} />
        </div>
      </div>

      {/* Bottom Section (Weather Details Grid - 10% bg, 15% border, 18% hover) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-white/10">
        
        {/* Feels Like */}
        <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/18 transition-all duration-300">
          <div className="p-2.5 bg-white/5 text-[#FDB813] rounded-xl border border-white/10">
            <Thermometer size={20} />
          </div>
          <div>
            <p className="text-[10px] md:text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Feels Like</p>
            <p className="text-sm md:text-base font-bold text-white">{current.feelsLike}°C</p>
          </div>
        </div>

        {/* Humidity */}
        <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/18 transition-all duration-300">
          <div className="p-2.5 bg-white/5 text-[#60A5FA] rounded-xl border border-white/10">
            <Droplets size={20} />
          </div>
          <div>
            <p className="text-[10px] md:text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Humidity</p>
            <p className="text-sm md:text-base font-bold text-white">{current.humidity}%</p>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/18 transition-all duration-300">
          <div className="p-2.5 bg-white/5 text-teal-300 rounded-xl border border-white/10">
            <Wind size={20} />
          </div>
          <div>
            <p className="text-[10px] md:text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Wind Speed</p>
            <p className="text-sm md:text-base font-bold text-white">{current.windSpeed} m/s</p>
          </div>
        </div>

        {/* Pressure */}
        <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/18 transition-all duration-300">
          <div className="p-2.5 bg-white/5 text-[#8B5CF6] rounded-xl border border-white/10">
            <Gauge size={20} />
          </div>
          <div>
            <p className="text-[10px] md:text-xs font-semibold text-[#94A3B8] uppercase tracking-wider">Pressure</p>
            <p className="text-sm md:text-base font-bold text-white">{current.pressure} hPa</p>
          </div>
        </div>

      </div>

    </div>
  );
}
