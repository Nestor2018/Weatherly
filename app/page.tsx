"use client";

import { useWeather } from "./hooks/useWeather";
import { SearchForm } from "./components/SearchForm";
import { ErrorMessage } from "./components/ErrorMessage";
import { WeatherDisplay } from "./components/WeatherDisplay";

export default function WeatherApp() {
  const { city, setCity, weather, error, loading, fetchWeather, clearResults } =
    useWeather();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeather();
  };

  const handleCityChange = (newCity: string) => {
    setCity(newCity);
    if (weather || error) {
      clearResults();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-indigo-600 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border border-white/20">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              Weatherly
            </h1>
            <p className="text-gray-600 text-sm">
              Conoce el clima en cualquier ciudad del mundo
            </p>
          </div>

          {/* Search form */}
          <SearchForm
            city={city}
            loading={loading}
            onCityChange={handleCityChange}
            onSubmit={handleSubmit}
          />

          {/* Error message */}
          {error && <ErrorMessage message={error} />}

          {/* Weather results */}
          {weather && <WeatherDisplay weather={weather} />}

          {/* Footer */}
          {!weather && !error && !loading && (
            <div className="text-center mt-6 text-gray-400 text-sm">
              <p>Ingresa el nombre de una ciudad para comenzar</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
