import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export async function getCurrentWeather(lat, lon) {
  const res = await axios.get(`${BASE_URL}/weather`, {
    params: { lat, lon, appid: API_KEY, units: "metric" },
  });
  return res.data;
}

export async function getForecast(lat, lon) {
  const res = await axios.get(`${BASE_URL}/forecast`, {
    params: { lat, lon, appid: API_KEY, units: "metric", cnt: 56 },
  });
  return res.data;
}

export function getWeatherIconUrl(icon, size = "2x") {
  return `https://openweathermap.org/img/wn/${icon}@${size}.png`;
}

export function processForecast(forecastData) {
  const daily = {};
  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toISOString().split("T")[0];
    if (!daily[dayKey]) {
      daily[dayKey] = {
        dt: item.dt,
        temps: [],
        icons: [],
        descriptions: [],
        date,
      };
    }
    daily[dayKey].temps.push(item.main.temp);
    daily[dayKey].icons.push(item.weather[0].icon);
    daily[dayKey].descriptions.push(item.weather[0].description);
  });

  return Object.values(daily)
    .slice(0, 7)
    .map((day) => ({
      dt: day.dt,
      date: day.date,
      temp_min: Math.round(Math.min(...day.temps)),
      temp_max: Math.round(Math.max(...day.temps)),
      icon: day.icons[Math.floor(day.icons.length / 2)],
      description: day.descriptions[Math.floor(day.descriptions.length / 2)],
    }));
}

export function formatDay(date) {
  const today = new Date();
  const d = new Date(date);
  if (d.toDateString() === today.toDateString()) return "Today";
  return d.toLocaleDateString("en-US", { weekday: "short" });
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
