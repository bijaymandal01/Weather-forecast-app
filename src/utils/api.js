import axios from 'axios';

// OpenWeatherMap API details
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
console.log(API_KEY)
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Map of weather conditions to simplified UI states
// States: "Sunny" | "Cloudy" | "Rainy" | "Snowy"
const conditionMap = (main) => {
  const m = (main || '').toLowerCase();
  if (m.includes('clear')) return 'Sunny';
  if (m.includes('rain') || m.includes('drizzle') || m.includes('thunderstorm')) return 'Rainy';
  if (m.includes('snow')) return 'Snowy';
  return 'Cloudy'; // clouds, mist, fog, haze, smoke, dust etc.
};

// Deterministic mock data generator using city name as seed
const generateMockWeather = (cityName) => {
  const city = cityName.trim().charAt(0).toUpperCase() + cityName.trim().slice(1).toLowerCase();
  
  // Create a deterministic hash from the city name
  let hash = 0;
  for (let i = 0; i < city.length; i++) {
    hash = city.charCodeAt(i) + ((hash << 5) - hash);
  }
  hash = Math.abs(hash);

  const countries = ['US', 'GB', 'CA', 'AU', 'JP', 'DE', 'FR', 'IN', 'BR', 'ZA'];
  const country = countries[hash % countries.length];

  // Determine base climate based on hash
  // Conditions: Sunny (0), Cloudy (1), Rainy (2), Snowy (3)
  const conditionIndex = hash % 4;
  const conditions = ['Sunny', 'Cloudy', 'Rainy', 'Snowy'];
  const condition = conditions[conditionIndex];

  // Base temperatures
  let baseTemp = 15; // default mild
  if (condition === 'Sunny') baseTemp = 25 + (hash % 10);
  if (condition === 'Cloudy') baseTemp = 14 + (hash % 8);
  if (condition === 'Rainy') baseTemp = 12 + (hash % 6);
  if (condition === 'Snowy') baseTemp = -2 - (hash % 8);

  // Description map
  const descriptions = {
    Sunny: ['clear sky', 'sunny skies', 'mainly clear'],
    Cloudy: ['scattered clouds', 'overcast clouds', 'broken clouds', 'misty haze'],
    Rainy: ['moderate rain', 'light shower rain', 'heavy intensity rain', 'scattered thunderstorms'],
    Snowy: ['light snow', 'heavy snow', 'snow showers', 'sleet and snow']
  };
  const descriptionList = descriptions[condition];
  const description = descriptionList[hash % descriptionList.length];

  // Icon codes corresponding to OpenWeatherMap standard icons
  const iconCodes = {
    Sunny: '01d',
    Cloudy: '03d',
    Rainy: '10d',
    Snowy: '13d'
  };
  const iconCode = iconCodes[condition];

  // Current weather
  const current = {
    temp: Math.round(baseTemp),
    feelsLike: Math.round(baseTemp + (condition === 'Sunny' ? 1.5 : -1.5)),
    tempMin: Math.round(baseTemp - 3 - (hash % 3)),
    tempMax: Math.round(baseTemp + 4 + (hash % 3)),
    humidity: condition === 'Rainy' ? 88 + (hash % 8) : condition === 'Snowy' ? 78 + (hash % 8) : 40 + (hash % 20),
    pressure: 1008 + (hash % 15),
    windSpeed: Math.round((2.5 + (hash % 10)) * 10) / 10,
    condition,
    description,
    iconCode,
  };

  // Hourly forecast (next 8 slots: 24h in 3-hour steps)
  const hourly = [];
  const startHour = new Date().getHours();
  for (let i = 0; i < 8; i++) {
    const targetHour = (startHour + i * 3) % 24;
    const timeStr = `${targetHour.toString().padStart(2, '0')}:00`;
    // temperature fluctuates throughout the day
    const timeFactor = Math.sin((targetHour - 6) / 24 * 2 * Math.PI); // peak temperature at 3-6pm
    const tempChange = timeFactor * 4;
    
    // Condition fluctuation
    let hrCondition = condition;
    if (condition === 'Sunny' && targetHour < 6 || targetHour > 19) {
      hrCondition = 'Sunny'; // clear night
    }
    
    hourly.push({
      time: timeStr,
      temp: Math.round(baseTemp + tempChange),
      condition: hrCondition,
      iconCode: hrCondition === 'Sunny' && (targetHour < 6 || targetHour > 19) ? '01n' : iconCodes[hrCondition]
    });
  }

  // 5-day forecast
  const weekly = [];
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const startDay = new Date().getDay();
  for (let i = 0; i < 5; i++) {
    const dayName = daysOfWeek[(startDay + i + 1) % 7];
    // Slightly fluctuate temperature and conditions for each day
    const daySeed = hash + i;
    const dayCondition = conditions[daySeed % 4];
    const dayBase = baseTemp + (daySeed % 5) - 2;

    weekly.push({
      day: dayName,
      tempMin: Math.round(dayBase - 3),
      tempMax: Math.round(dayBase + 3),
      condition: dayCondition,
      description: descriptions[dayCondition][daySeed % descriptions[dayCondition].length],
      iconCode: iconCodes[dayCondition]
    });
  }

  return {
    city,
    country,
    current,
    hourly,
    weekly
  };
};

/**
 * Fetches complete weather data for a given city.
 * @param {string} city - The city name to search for.
 * @returns {Promise<object>} - Normalized weather data object.
 */
export const fetchWeatherData = async (city) => {
  if (!city || city.trim() === '') {
    throw new Error('City name cannot be empty');
  }

  // If no API Key is provided, use the high-fidelity mock generator
  if (!API_KEY || API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY_HERE') {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simple mock error for demo: if typing "error" or a blank city
        const query = city.trim().toLowerCase();
        if (query === 'error' || query === 'unknown' || query === 'invalid') {
          reject(new Error('City not found. Please try a valid location.'));
        } else {
          resolve(generateMockWeather(city));
        }
      }, 800); // realistic network delay simulation
    });
  }

  try {
    // 1. Get current weather
    const currentRes = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
      }
    });

    // 2. Get 5-day forecast
    const forecastRes = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        appid: API_KEY,
        units: 'metric',
      }
    });

    const currentData = currentRes.data;
    const forecastData = forecastRes.data;

    // Normalizing Current Weather
    const weatherCondition = currentData.weather[0];
    const current = {
      temp: Math.round(currentData.main.temp),
      feelsLike: Math.round(currentData.main.feels_like),
      tempMin: Math.round(currentData.main.temp_min),
      tempMax: Math.round(currentData.main.temp_max),
      humidity: currentData.main.humidity,
      pressure: currentData.main.pressure,
      windSpeed: currentData.wind.speed,
      condition: conditionMap(weatherCondition.main),
      description: weatherCondition.description,
      iconCode: weatherCondition.icon,
    };

    // Normalizing Hourly Weather (Take the first 8 intervals, which is 24 hours of 3-hour forecasts)
    const hourly = forecastData.list.slice(0, 8).map((item) => {
      const date = new Date(item.dt * 1000);
      const timeStr = `${date.getHours().toString().padStart(2, '0')}:00`;
      return {
        time: timeStr,
        temp: Math.round(item.main.temp),
        condition: conditionMap(item.weather[0].main),
        iconCode: item.weather[0].icon,
      };
    });

    // Normalizing 5-day forecast (Aggregate by day)
    // The forecast list returns 3-hour intervals. We'll group them by day or take one representative forecast per day.
    // Taking the forecast for midday (12:00) is a standard way to represent a day's weather.
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const weeklyMap = {};

    forecastData.list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const today = new Date();
      
      // Skip current day in weekly forecast, focus on the upcoming 5 days
      if (date.getDate() === today.getDate()) return;

      const dateStr = date.toDateString();
      if (!weeklyMap[dateStr]) {
        weeklyMap[dateStr] = [];
      }
      weeklyMap[dateStr].push(item);
    });

    // Process daily buckets to get representative metrics
    const weekly = Object.keys(weeklyMap).slice(0, 5).map((dateKey) => {
      const dayForecasts = weeklyMap[dateKey];
      const dateObj = new Date(dateKey);
      
      // Calculate high/low for the day
      let tempMin = Infinity;
      let tempMax = -Infinity;
      dayForecasts.forEach(f => {
        if (f.main.temp_min < tempMin) tempMin = f.main.temp_min;
        if (f.main.temp_max > tempMax) tempMax = f.main.temp_max;
      });

      // Find midday forecast (around 12:00-15:00) as the representative condition
      let representative = dayForecasts[Math.floor(dayForecasts.length / 2)];
      const midday = dayForecasts.find(f => {
        const hour = new Date(f.dt * 1000).getHours();
        return hour >= 11 && hour <= 14;
      });
      if (midday) representative = midday;

      return {
        day: daysOfWeek[dateObj.getDay()],
        tempMin: Math.round(tempMin),
        tempMax: Math.round(tempMax),
        condition: conditionMap(representative.weather[0].main),
        description: representative.weather[0].description,
        iconCode: representative.weather[0].icon,
      };
    });

    return {
      city: currentData.name,
      country: currentData.sys.country,
      current,
      hourly,
      weekly,
    };
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('City not found. Please try a valid location.');
    }
    throw new Error(error.message || 'Failed to fetch weather data. Please try again.');
  }
};
