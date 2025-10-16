// types/weather.ts
export interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface MainWeatherData {
  temp: number;
  feels_like?: number;
  humidity?: number;
  pressure?: number;
}

export interface Coord {
  lat: number;
  lon: number;
}

export interface Coord {
  lat: number;
  lon: number;
}

export interface WeatherData {
  id: string;
  name: string;
  country: string; // Country is directly on weatherByCity, not in sys
  coord: Coord;
  base?: string;
  main: MainWeatherData;
  weather: Weather[];
  wind?: {
    speed: number;
  };
  // sys property doesn't exist in this API response
}

export interface WeatherResponse {
  weatherByCity: WeatherData;
}