import { useState } from "react";
import { useLazyQuery } from "@apollo/client/react";
import { GET_WEATHER_FOR_CITY } from "@/graphql/queries";
import WeatherCard from "@/components/WeatherCard";

// Simple interface for weather data
interface WeatherData {
  name: string;
  main: {
    temp: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
}

export default function Home() {
  const [city, setCity] = useState("");
  const [getWeather, { loading, error, data }] = useLazyQuery(GET_WEATHER_FOR_CITY);
  
  const handleSearch = () => {
    if (city.trim()) {
      getWeather({ variables: { city: city.trim() } });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // Debug: log the data to see what we're getting
  console.log('Weather data:', data);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Weather App
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Get real-time weather information
        </p>

        {/* Search Section */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter city name..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "..." : "Search"}
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <p className="text-red-800">
              Error: {error.message}
            </p>
          </div>
        )}

        {/* No Data State */}
        {data && !data.weatherByCity && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
            <p className="text-yellow-800">
              City not found. Please try another city.
            </p>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <p className="text-blue-600">Loading weather data...</p>
          </div>
        )}

        {/* Weather Data */}
        {data && data.weatherByCity && (
          <WeatherCard
            name={data.weatherByCity.name}
            temperature={Math.round(data.weatherByCity.main.temp - 273.15)}
            description={data.weatherByCity.weather[0].description}
            icon={data.weatherByCity.weather[0].icon}
          />
        )}

        {/* Debug Info - Remove in production */}
        {process.env.NODE_ENV === 'development' && data && (
          <div className="mt-4 p-3 bg-gray-100 rounded text-xs">
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}