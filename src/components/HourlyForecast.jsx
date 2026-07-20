import React from 'react';
import { Clock } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

export default function HourlyForecast({ hourlyData }) {
  if (!hourlyData || hourlyData.length === 0) return null;

  return (
    <div className="w-full glass-panel rounded-3xl p-6 mb-6 select-none hover:shadow-lg transition-all duration-300">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
        <Clock size={18} className="text-[#38BDF8] stroke-[2.5]" />
        <h3 className="font-display font-bold text-base md:text-lg text-white">
          Hourly Forecast
        </h3>
        <span className="text-[10px] md:text-xs font-semibold px-2 py-0.5 rounded-md bg-white/10 text-[#38BDF8] border border-white/10 ml-auto">
          24h Overview
        </span>
      </div>

      {/* Horizontal Scroll Cards Container */}
      <div className="flex gap-4 overflow-x-auto pb-2 pt-1.5 custom-scrollbar snap-x scroll-smooth">
        {hourlyData.map((item, index) => {
          const isFirst = index === 0;

          return (
            <div
              key={index}
              className={`flex-none snap-start w-24 md:w-28 rounded-2xl p-4 flex flex-col items-center justify-between border text-center transition-all duration-300 cursor-pointer ${
                isFirst
                  ? 'bg-black/35 border-[#38BDF8]/40 shadow-lg shadow-[#38BDF8]/5 hover:-translate-y-1'
                  : 'bg-black/20 hover:bg-black/30 border-white/10 hover:scale-102 hover:-translate-y-1'
              }`}
            >
              {/* Time */}
              <span className={`text-xs font-semibold ${isFirst ? 'text-white font-bold' : 'text-[#94A3B8]'}`}>
                {isFirst ? 'Now' : item.time}
              </span>

              {/* Weather Icon (small container) */}
              <div className="my-3.5 p-1 bg-white/5 rounded-full animate-float" style={{ animationDelay: `${index * 0.25}s` }}>
                <WeatherIcon condition={item.condition} iconCode={item.iconCode} size={32} />
              </div>

              {/* Temp Highlighted in Sky Blue */}
              <span className="font-display font-extrabold text-lg md:text-xl text-[#38BDF8]">
                {item.temp}°
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
