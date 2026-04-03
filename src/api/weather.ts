import axios from "axios";

// well here we will get the city to coordinates

export const getCoordinates = async (city: string) => {
  const res = await axios.get(
    "https://geocoding-api.open-meteo.com/v1/search",
    {
      params: { name: city },
    }
  );
  return res.data.results?.[0];
};

// now coordinates to weather

export const getWeather = async (lat: number, lon: number) => {
  const res = await axios.get("https://api.open-meteo.com/v1/forecast", {
    params: {
      latitude: lat,
      longitude: lon,
      current_weather: true,
      hourly: "temperature_2m",
      daily: "temperature_2m_max,temperature_2m_min",
    },
  });
  return res.data;
};
