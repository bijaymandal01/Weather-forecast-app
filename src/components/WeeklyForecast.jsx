import React from 'react';
import { Calendar } from 'lucide-react';
import WeatherIcon from './WeatherIcon';

export default function WeeklyForecast({ weeklyData }) {
  if (!weeklyData || weeklyData.length === 0) return null;

  // Find the global min and max temperatures to normalize range bars
  const temps = weeklyData.flatMap(day => [day.tempMin, day.tempMax]);
  const globalMin = Math.min(...temps);
  const globalMax = Math.max(...temps);
  const globalRange = globalMax - globalMin || 1;

  return (
    <div className="w-full glass-panel rounded-3xl p-6 select-none hover:shadow-lg transition-all duration-300">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
        <Calendar size={18} className="text-[#38BDF8] stroke-[2.5]" />
        <h3 className="font-display font-bold text-base md:text-lg text-white">
          5-Day Forecast
        </h3>
      </div>

      {/* Forecast Rows */}
      <div className="flex flex-col gap-3">
        {weeklyData.map((day, index) => {
          // Calculate percentage offsets for the custom range bar
          const minPercent = ((day.tempMin - globalMin) / globalRange) * 100;
          const maxPercent = ((day.tempMax - globalMin) / globalRange) * 100;
          const barWidth = maxPercent - minPercent;

          return (
            <div
              key={index}
              className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-black/20 hover:bg-black/30 border border-white/10 hover:scale-101 transition-all duration-200"
            >
              {/* Day Label */}
              <span className="w-12 font-semibold text-sm md:text-base text-white">
                {day.day}
              </span>

              {/* Icon & Description */}
              <div className="flex items-center gap-2.5 flex-1 min-w-[100px] md:min-w-[140px]">
                <div className="p-1 bg-white/5 rounded-full animate-float" style={{ animationDelay: `${index * 0.15}s` }}>
                  <WeatherIcon condition={day.condition} iconCode={day.iconCode} size={28} />
                </div>
                <span className="text-xs md:text-sm font-medium text-[#CBD5E1] capitalize truncate max-w-[100px] md:max-w-none">
                  {day.description}
                </span>
              </div>

              {/* Temps and Bar */}
              <div className="flex items-center gap-3 justify-end">
                {/* Min Temp */}
                <span className="w-8 text-right text-xs md:text-sm font-medium text-[#CBD5E1]">
                  {day.tempMin}°
                </span>

                {/* Progress Range Bar */}
                <div className="hidden sm:block relative w-20 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    style={{
                      left: `${minPercent}%`,
                      width: `${barWidth}%`
                    }}
                    className="absolute h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#6366F1]"
                  ></div>
                </div>

                {/* Max Temp - Highlighted in Sky Blue */}
                <span className="w-8 text-right text-xs md:text-sm font-bold text-[#38BDF8]">
                  {day.tempMax}°
                </span>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
