import { useRouter } from 'next/router';
import { useQuery } from '@apollo/client/react';
import { GET_WEATHER_FOR_CITY } from '@/graphql/queries';
import WeatherCard from '@/components/WeatherCard';
import Link from 'next/link';
import { WeatherResponse } from '@/types/weather';

export default function CityPage() {
    const router = useRouter();
    const { cityName } = router.query;

    const { loading, error, data } = useQuery<WeatherResponse>(GET_WEATHER_FOR_CITY, {
        variables: { city: cityName },
        skip: !cityName,
    });

    const weatherData = data?.weatherByCity;

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
                    <p className="text-blue-600 text-xl">Loading weather data for {cityName}...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                        <p className="text-red-800">Error: {error.message}</p>
                    </div>
                    <Link href="/" className="text-blue-500 hover:text-blue-600">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    if (!weatherData) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-center">
                        <p className="text-yellow-800">City &quot{cityName}&quot not found.</p>
                    </div>
                    <Link href="/" className="block text-center text-blue-500 hover:text-blue-600 mt-4">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-400 to-blue-600 p-4">
            <div className="max-w-4xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center text-white hover:text-blue-100 mb-6"
                >
                    ← Back to Home
                </Link>

                {/* Weather Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8">
                    <WeatherCard
                        name={weatherData.name}
                        temperature={Math.round(weatherData.main.temp - 273.15)}
                        description={weatherData.weather[0].description}
                        icon={weatherData.weather[0].icon}
                        country={weatherData.country} // Now using weatherData.country directly
                        feelsLike={weatherData.main.feels_like ? Math.round(weatherData.main.feels_like - 273.15) : undefined}
                        humidity={weatherData.main.humidity}
                        windSpeed={weatherData.wind?.speed}
                        showDetailsButton={false}
                    />
                </div>

                {/* Additional Weather Details - Only show if data exists */}
                {(weatherData.main.feels_like || weatherData.main.humidity || weatherData.wind?.speed || weatherData.main.pressure) && (
                    <div className="bg-white rounded-2xl shadow-xl p-6 mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                        {weatherData.main.feels_like !== undefined && (
                            <div className="text-center">
                                <div className="text-gray-500 text-sm">Feels Like</div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {Math.round(weatherData.main.feels_like - 273.15)}°C
                                </div>
                            </div>
                        )}
                        {weatherData.main.humidity !== undefined && (
                            <div className="text-center">
                                <div className="text-gray-500 text-sm">Humidity</div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {weatherData.main.humidity}%
                                </div>
                            </div>
                        )}
                        {weatherData.wind?.speed !== undefined && (
                            <div className="text-center">
                                <div className="text-gray-500 text-sm">Wind Speed</div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {weatherData.wind.speed} m/s
                                </div>
                            </div>
                        )}
                        {weatherData.main.pressure !== undefined && (
                            <div className="text-center">
                                <div className="text-gray-500 text-sm">Pressure</div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {weatherData.main.pressure} hPa
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Coordinates */}
                {weatherData.coord && (
                    <div className="bg-white rounded-2xl shadow-xl p-6 mt-6 text-center">
                        <div className="text-gray-500 text-sm">Coordinates</div>
                        <div className="text-lg font-semibold text-gray-800">
                            {weatherData.coord.lat.toFixed(4)}, {weatherData.coord.lon.toFixed(4)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}