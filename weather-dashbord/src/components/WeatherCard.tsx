interface WeatherCardProps {
  name: string;
  temperature: number;
  description: string;
  icon: string;
}

export default function WeatherCard({ name, temperature, description, icon }: WeatherCardProps) {
  return (
    <div className="bg-blue-50 p-6 rounded-lg shadow-md border border-blue-200 mt-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{name}</h2>
      <div className="flex items-center justify-center gap-4">
        <img 
          src={`http://openweathermap.org/img/w/${icon}.png`} 
          alt={description}
          className="w-16 h-16"
        />
        <div className="text-center">
          <p className="text-3xl font-bold text-gray-700">{temperature}°C</p>
          <p className="text-gray-600 capitalize">{description}</p>
        </div>
      </div>
    </div>
  );
}