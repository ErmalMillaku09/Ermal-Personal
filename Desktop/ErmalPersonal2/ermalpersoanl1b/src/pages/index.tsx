import { useState } from "react";
import { useRouter } from "next/router";
import { useLazyQuery } from "@apollo/client/react"; // Fixed import
import { GET_WEATHER_FOR_CITY } from "@/graphql/queries";
import WeatherCard from "@/components/WeatherCard";
import DefaultCities from "@/components/DefaultCities";
import { WeatherResponse } from "@/types/weather";
import SearchSection from "@/components/SearchSection";
export default function Home() {
  const [city, setCity] = useState("");
  const [getWeather, { loading, error, data }] = useLazyQuery<WeatherResponse>(
    GET_WEATHER_FOR_CITY
  );
  const router = useRouter();
  
  const handleSearch = () => {
    if (city.trim()) {
      getWeather({ variables: { city: city.trim() } });
    }
  };

  const handleCityClick = (cityName: string) => {
    router.push(`/city/${encodeURIComponent(cityName)}`);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const weatherData = data?.weatherByCity;
  const showWeatherCard = !!weatherData;

  return (
  <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-700 from-slate-100 to-blue-100 shadow-xl">
    <div className="max-w-6xl mx-auto">
      {/* Search Section */}
      <SearchSection
        city={city}
        setCity={setCity}
        loading={loading}
        onSearch={handleSearch}
        onKeyPress={handleKeyPress}
      />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weather Results Sidebar */}
        <div className="lg:col-span-1">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4 mb-6">
              <p className="text-red-800 font-medium">Error: {error.message}</p>
            </div>
          )}

          {data && !weatherData && (
            <div className="bg-yellow-50 border-l-4 border-yellow-500 rounded-lg p-4 mb-6">
              <p className="text-yellow-800 font-medium">
                City not found. Please try another city.
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
              </div>
            </div>
          )}

          {weatherData && (
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <WeatherCard
                name={weatherData.name}
                temperature={Math.round(weatherData.main.temp - 273.15)}
                description={weatherData.weather[0].description}
                icon={weatherData.weather[0].icon}
                country={weatherData.country}
                showDetailsButton={true}
              />
            </div>
          )}
        </div>

        {/* Default Cities - Takes 2/3 width on desktop */}
        <div className="lg:col-span-3">
          <DefaultCities onCityClick={handleCityClick} />
        </div>
      </div>
    </div>
  </div>
);
}