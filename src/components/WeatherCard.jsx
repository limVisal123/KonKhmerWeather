import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentWeather, getForecast, getWeatherIconUrl, processForecast, formatDate } from "../services/weatherApi";
import { cityToSlug } from "../data/cambodiaCities";
import Loader from "./Loader";

function StatPill({ icon, label, value }) {
  return (
    <div className="glass rounded-xl px-3 py-2.5 flex items-center gap-2">
      <span className="text-base">{icon}</span>
      <div>
        <p className="text-white/40 text-xs">{label}</p>
        <p className="text-white text-sm font-semibold">{value}</p>
      </div>
    </div>
  );
}

function LiveClock({ timezone }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const now = new Date();
      const offset = timezone || 0; // seconds from UTC
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const local = new Date(utc + offset * 1000);
      setTime(
        local.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [timezone]);

  return <span>{time}</span>;
}

export default function WeatherCard({ city, compact = false }) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [w, f] = await Promise.all([
          getCurrentWeather(city.lat, city.lon),
          getForecast(city.lat, city.lon),
        ]);
        if (!cancelled) {
          setWeather(w);
          setForecast(processForecast(f));
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError("Failed to load weather data.");
          setLoading(false);
        }
      }
    }
    load();
    return () => { cancelled = true; };
  }, [city.lat, city.lon]);

  if (loading) return <Loader />;
  if (error)
    return (
      <div className="glass-card rounded-2xl p-6 text-center">
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    );

  const icon = weather.weather[0].icon;
  const condition = weather.weather[0].description;

  return (
    <div
      className="glass-card rounded-2xl p-6 cursor-pointer"
      onClick={() => navigate(`/weather/${cityToSlug(city.name)}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-white text-xl font-bold" style={{ fontFamily: "Outfit, sans-serif" }}>
            {city.name}
          </h3>
          <p className="text-white/40 text-xs mt-0.5">{city.province} Province</p>
          <p className="text-white/50 text-xs mt-1">{formatDate(new Date(weather.dt * 1000))}</p>
          <p className="text-blue-300/70 text-xs font-mono mt-0.5">
            <LiveClock timezone={weather.timezone} />
          </p>
        </div>
        <img
          src={getWeatherIconUrl(icon)}
          alt={condition}
          className="w-16 h-16 -mt-1 drop-shadow-lg"
        />
      </div>

      {/* Temperature */}
      <div className="flex items-end gap-2 mb-1">
        <span
          className="text-5xl font-bold text-white leading-none"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {Math.round(weather.main.temp)}°
        </span>
        <span className="text-white/40 text-lg mb-1">C</span>
      </div>
      <p className="text-white/60 text-sm capitalize mb-5">{condition}</p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        <StatPill icon="💧" label="Humidity" value={`${weather.main.humidity}%`} />
        <StatPill icon="💨" label="Wind" value={`${Math.round(weather.wind.speed)} m/s`} />
        <StatPill icon="🌡️" label="Pressure" value={`${weather.main.pressure} hPa`} />
        <StatPill
          icon="👁️"
          label="Visibility"
          value={`${(weather.visibility / 1000).toFixed(1)} km`}
        />
      </div>
    </div>
  );
}
