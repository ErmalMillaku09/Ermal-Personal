import Link from 'next/link';

interface WeatherCardProps {
  name: string;
  temperature: number;
  description: string;
  icon: string;
  country?: string;
  feelsLike?: number;
  humidity?: number;
  windSpeed?: number;
  showDetailsButton?: boolean;
}

export default function WeatherCard({
  name,
  temperature,
  description,
  icon,
  country,
  feelsLike,
  humidity,
  windSpeed,
  showDetailsButton = true
}: WeatherCardProps) {
  return (
    <div className="bg-gradient-to-br from-white to-blue-50 rounded-2xl shadow-lg p-6 border border-blue-100">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {name} {country && <span className="text-lg text-gray-600">({country})</span>}
          </h2>
          <p className="text-gray-600 capitalize">{description}</p>
        </div>
        <img
          src={`http://openweathermap.org/img/w/${icon}.png`}
          alt={description}
          className="w-16 h-16"
        />
      </div>
      
      <div className="text-center mb-4">
        <div className="text-5xl font-bold text-gray-800">{temperature}°C</div>
      </div>

      {/* Additional weather info */}
      {(feelsLike !== undefined || humidity !== undefined || windSpeed !== undefined) && (
        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          {feelsLike !== undefined && (
            <div>
              <div className="text-sm text-gray-500">Feels Like</div>
              <div className="font-semibold text-gray-800">{feelsLike}°C</div>
            </div>
          )}
          {humidity !== undefined && (
            <div>
              <div className="text-sm text-gray-500">Humidity</div>
              <div className="font-semibold text-gray-800">{humidity}%</div>
            </div>
          )}
          {windSpeed !== undefined && (
            <div>
              <div className="text-sm text-gray-500">Wind</div>
              <div className="font-semibold text-gray-800">{windSpeed} m/s</div>
            </div>
          )}
        </div>
      )}

      {showDetailsButton && (
        <Link 
          href={`/city/${name}`}
        className="block w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-3 rounded-xl hover:from-blue-600
         hover:to-purple-700 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
        >
          View Detailed Forecast
        </Link>
      )}
    </div>
  );
}