import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { slugToCity } from "../data/cambodiaCities";
import {
  getCurrentWeather,
  getForecast,
  getWeatherIconUrl,
  processForecast,
  formatDate,
} from "../services/weatherApi";
import WeeklyForecast from "../components/WeeklyForecast";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="glass-card rounded-2xl p-4 flex flex-col gap-1">
      <div className="flex items-center gap-2 text-white/40 text-xs font-medium uppercase tracking-wider">
        <span className="text-base">{icon}</span>
        {label}
      </div>
      <p className="text-white text-2xl font-bold" style={{ fontFamily: "Outfit, sans-serif" }}>
        {value}
      </p>
      {sub && <p className="text-white/40 text-xs">{sub}</p>}
    </div>
  );
}

function LiveClock({ timezone }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    function update() {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const local = new Date(utc + (timezone || 0) * 1000);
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

export default function WeatherDetail() {
  const { city: citySlug } = useParams();
  const city = slugToCity(citySlug);

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!city) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([
      getCurrentWeather(city.lat, city.lon),
      getForecast(city.lat, city.lon),
    ])
      .then(([w, f]) => {
        if (!cancelled) {
          setWeather(w);
          setForecast(processForecast(f));
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load weather data. Check your API key.");
          setLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, [city?.lat, city?.lon]);

  if (!city) {
    return (
      <div className="bg-khmer min-h-screen flex items-center justify-center">
        <div className="glass-card rounded-2xl p-10 text-center max-w-sm mx-4">
          <p className="text-5xl mb-4">🌍</p>
          <h2 className="text-white text-xl font-bold mb-2" style={{ fontFamily: "Outfit, sans-serif" }}>
            City not found
          </h2>
          <p className="text-white/50 text-sm mb-6">
            "{citySlug}" isn't in our Cambodia city list.
          </p>
          <Link
            to="/"
            className="inline-block bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-xl px-6 py-2.5 text-sm font-medium transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-khmer min-h-screen">
      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 py-10 space-y-6">
        {/* Back + Search */}
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="glass rounded-xl p-2.5 text-white/60 hover:text-white transition-colors flex-shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <SearchBar placeholder="Search another city..." />
        </div>

        {loading && (
          <div>
            <Loader variant="fullpage" />
          </div>
        )}

        {error && (
          <div className="glass-card rounded-2xl p-8 text-center">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {!loading && !error && weather && (
          <>
            {/* Main weather card */}
            <div className="glass-card rounded-3xl p-6 md:p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 text-white/40 text-xs mb-1">
                    <span>📍</span>
                    <span>{city.province} Province</span>
                  </div>
                  <h1
                    className="text-white text-3xl md:text-4xl font-bold"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {city.name}
                  </h1>
                  <p className="text-white/40 text-sm mt-1">{formatDate(new Date())}</p>
                  <p className="text-blue-300/70 text-sm font-mono mt-0.5">
                    <LiveClock timezone={weather.timezone} />
                  </p>
                </div>
                <img
                  src={getWeatherIconUrl(weather.weather[0].icon, "4x")}
                  alt={weather.weather[0].description}
                  className="w-24 h-24 -mt-2 drop-shadow-2xl"
                />
              </div>

              <div className="flex items-end gap-3 mb-2">
                <span
                  className="text-7xl font-black text-white leading-none"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {Math.round(weather.main.temp)}°
                </span>
                <div className="mb-2">
                  <p className="text-white/40 text-lg">C</p>
                  <p className="text-white/40 text-sm">
                    Feels {Math.round(weather.main.feels_like)}°
                  </p>
                </div>
              </div>
              <p className="text-white/70 text-lg capitalize mb-1">
                {weather.weather[0].description}
              </p>
              <p className="text-white/30 text-sm">
                H: {Math.round(weather.main.temp_max)}° · L: {Math.round(weather.main.temp_min)}°
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              <StatCard
                icon="💧"
                label="Humidity"
                value={`${weather.main.humidity}%`}
                sub={weather.main.humidity > 70 ? "High moisture" : "Comfortable"}
              />
              <StatCard
                icon="💨"
                label="Wind"
                value={`${Math.round(weather.wind.speed)} m/s`}
                sub={`Direction ${weather.wind.deg}°`}
              />
              <StatCard
                icon="🌡️"
                label="Pressure"
                value={`${weather.main.pressure}`}
                sub="hPa"
              />
              <StatCard
                icon="👁️"
                label="Visibility"
                value={`${(weather.visibility / 1000).toFixed(1)}`}
                sub="kilometres"
              />
              <StatCard
                icon="☁️"
                label="Cloud Cover"
                value={`${weather.clouds.all}%`}
                sub="Sky coverage"
              />
              <StatCard
                icon="🌅"
                label="Sunrise"
                value={new Date(weather.sys.sunrise * 1000).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                sub={`Sunset ${new Date(weather.sys.sunset * 1000).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`}
              />
            </div>

            {/* Weekly Forecast */}
            <div className="glass-card rounded-2xl p-6">
              <WeeklyForecast forecast={forecast} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
