import Link from 'next/link';

interface DefaultCitiesProps {
  onCityClick: (cityName: string) => void;
}

const defaultCities = [
  { name: 'New York', country: 'US', emoji: '🗽' },
  { name: 'London', country: 'GB', emoji: '🇬🇧' },
  { name: 'Tokyo', country: 'JP', emoji: '🗼' },
  { name: 'Paris', country: 'FR', emoji: '🥖' },
  { name: 'Sydney', country: 'AU', emoji: '🐨' }
];

export default function DefaultCities({ onCityClick }: DefaultCitiesProps) {
  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Popular Cities
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {defaultCities.map((city) => (
          <button
            key={city.name}
            onClick={() => onCityClick(city.name)}
            className="bg-gradient-to-br from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border-2 border-blue-200 rounded-xl p-4 text-left transition-all duration-300 hover:scale-105 hover:shadow-lg group"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-gray-800 text-lg group-hover:text-blue-700">
                  {city.name}
                </div>
                <div className="text-sm text-gray-600 mt-1">{city.country}</div>
              </div>
              <div className="text-2xl">{city.emoji}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
