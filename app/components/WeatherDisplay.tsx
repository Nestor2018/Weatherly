import { WeatherData } from '../hooks/useWeather';
import { getWeatherEmoji } from '../utils/weatherUtils';

interface WeatherDisplayProps {
  weather: WeatherData;
}

export function WeatherDisplay({ weather }: WeatherDisplayProps) {
  return (
    <div className="animate-fadeIn">
      {/* City and weather emoji */}
      <div className="text-center mb-6">
        <div className="text-7xl mb-4 animate-bounce-slow">
          {getWeatherEmoji(weather.description)}
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          {weather.cityName}
        </h2>
        <p className="text-lg text-gray-600 capitalize">
          {weather.description}
        </p>
      </div>

      {/* Main temperature */}
      <div className="text-center mb-6 py-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl">
        <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          {weather.temperature}°C
        </div>
        <p className="text-gray-600 mt-2">
          Feels like: {weather.feelsLike}°C
        </p>
      </div>

      {/* Additional details */}
      <div className="grid grid-cols-2 gap-4">
        {/* Humidity */}
        <div className="bg-blue-50 rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">💧</div>
          <p className="text-gray-600 text-sm mb-1">Humidity</p>
          <p className="text-2xl font-bold text-blue-600">{weather.humidity}%</p>
        </div>

        {/* Wind */}
        <div className="bg-indigo-50 rounded-xl p-4 text-center">
          <div className="text-3xl mb-2">💨</div>
          <p className="text-gray-600 text-sm mb-1">Wind</p>
          <p className="text-2xl font-bold text-indigo-600">{weather.windSpeed} km/h</p>
        </div>
      </div>
    </div>
  );
}
