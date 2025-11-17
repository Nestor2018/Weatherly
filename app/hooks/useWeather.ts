import { useState } from 'react';

export interface WeatherData {
  temperature: number;
  humidity: number;
  description: string;
  feelsLike: number;
  windSpeed: number;
  cityName: string;
  icon: string;
}

export function useWeather() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
      if (!apiKey) {
        throw new Error('API key not configured');
      }

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=es`
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Clave de API inválida');
        } else if (response.status === 404) {
          throw new Error('Ciudad no encontrada');
        } else {
          throw new Error('Error al obtener datos del clima');
        }
      }

      const data = await response.json();
      setWeather({
        temperature: Math.round(data.main.temp),
        humidity: data.main.humidity,
        description: data.weather[0].description,
        feelsLike: Math.round(data.main.feels_like),
        windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
        cityName: data.name,
        icon: data.weather[0].icon,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => {
    setWeather(null);
    setError('');
  };

  return {
    city,
    setCity,
    weather,
    error,
    loading,
    fetchWeather,
    clearResults,
  };
}
