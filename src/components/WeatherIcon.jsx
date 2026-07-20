import React from 'react';
import { 
  Sun, 
  Moon, 
  Cloud, 
  CloudRain, 
  Snowflake, 
  CloudLightning, 
  Wind, 
  CloudSun 
} from 'lucide-react';

export default function WeatherIcon({ condition, iconCode, size = 48, className = '' }) {
  // Normalize code and condition
  const code = (iconCode || '').toLowerCase();
  const cond = (condition || '').toLowerCase();

  // If specific OpenWeatherMap codes are sent
  if (code) {
    if (code === '01d') {
      return <Sun size={size} className={`text-[#FDB813] animate-spin-slow stroke-[2] ${className}`} />;
    }
    if (code === '01n') {
      return <Moon size={size} className={`text-indigo-200 stroke-[2] ${className}`} />;
    }
    if (code === '02d' || code === '02n') {
      return <CloudSun size={size} className={`text-[#D1D5DB] stroke-[2] ${className}`} />;
    }
    if (['03d', '03n', '04d', '04n'].includes(code)) {
      return <Cloud size={size} className={`text-[#D1D5DB] stroke-[2] ${className}`} />;
    }
    if (['09d', '09n', '10d', '10n'].includes(code)) {
      return <CloudRain size={size} className={`text-[#60A5FA] stroke-[2] ${className}`} />;
    }
    if (code.startsWith('11')) {
      return <CloudLightning size={size} className={`text-[#8B5CF6] stroke-[2] ${className}`} />;
    }
    if (code.startsWith('13')) {
      return <Snowflake size={size} className={`text-sky-200 animate-pulse stroke-[2] ${className}`} />;
    }
    if (code.startsWith('50')) {
      return <Wind size={size} className={`text-teal-300 stroke-[2] ${className}`} />;
    }
  }

  // Fallback to text condition name
  switch (cond) {
    case 'sunny':
    case 'clear':
      return <Sun size={size} className={`text-[#FDB813] animate-spin-slow stroke-[2] ${className}`} />;
    case 'rainy':
    case 'rain':
    case 'drizzle':
      return <CloudRain size={size} className={`text-[#60A5FA] stroke-[2] ${className}`} />;
    case 'snowy':
    case 'snow':
      return <Snowflake size={size} className={`text-sky-200 animate-pulse stroke-[2] ${className}`} />;
    case 'cloudy':
    case 'clouds':
    case 'mist':
    case 'fog':
      return <Cloud size={size} className={`text-[#D1D5DB] stroke-[2] ${className}`} />;
    case 'storm':
    case 'thunderstorm':
    case 'lightning':
      return <CloudLightning size={size} className={`text-[#8B5CF6] stroke-[2] ${className}`} />;
    default:
      return <Cloud size={size} className={`text-[#D1D5DB] stroke-[2] ${className}`} />;
  }
}
