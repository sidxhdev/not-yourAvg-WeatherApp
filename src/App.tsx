import { useState } from "react";
import { getCoordinates, getWeather } from "./api/weather";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const handleSearch = async () => {
    if (!city) return;

    const location = await getCoordinates(city);

    if (!location) {
      alert("City not found");
      return;
    }

    const data = await getWeather(location.latitude, location.longitude);

    setWeather({
      name: location.name,
      temp: data.current_weather.temperature,
      wind: data.current_weather.windspeed,
    });
  };

  return (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 p-4">
    
    {/* 🔍 Search Box */}
    <div className="bg-white shadow-md rounded-xl p-4 flex gap-2 w-full max-w-md">
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
      >
        Search
      </button>
    </div>

    {/* 🌤 Weather Card */}
    {weather && (
      <div className="mt-6 bg-white shadow-md rounded-xl p-6 w-full max-w-md text-center">
        <h2 className="text-2xl font-semibold mb-2">
          {weather.name}
        </h2>

        <p className="text-4xl font-bold mb-2">
          {weather.temp}°C
        </p>

        <p className="text-gray-500">
          Wind: {weather.wind} km/h
        </p>
      </div>
    )}
  </div>
);
}

export default App;
