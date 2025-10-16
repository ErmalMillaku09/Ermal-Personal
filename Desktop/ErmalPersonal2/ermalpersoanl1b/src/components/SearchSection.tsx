import React from 'react';

interface SearchSectionProps {
  city: string;
  setCity: (city: string) => void;
  loading: boolean;
  onSearch: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

export default function SearchSection({ 
  city, 
  setCity, 
  loading, 
  onSearch, 
  onKeyPress 
}: SearchSectionProps) {
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-xl p-8 mb-8">
      <h1 className="text-4xl font-bold text-white text-center mb-2">
        Weather App
      </h1>
      <p className="text-blue-100 text-center mb-6 text-lg">
        Discover real-time weather anywhere
      </p>

      <div className="flex gap-3 max-w-2xl mx-auto">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={onKeyPress}
          placeholder="Search for a city..."
          className="flex-1 px-6 py-4 border-0 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-300 text-lg shadow-lg"
        />
        <button
          onClick={onSearch}
          disabled={loading}
          className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {loading ? "🔍" : "Search"}
        </button>
      </div>
    </div>
  );
}