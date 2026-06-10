import { useEffect, useState } from "react";
import { cambodiaCities } from "../data/cambodiaCities";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import WeeklyForecast from "../components/WeeklyForecast";
import Loader from "../components/Loader";
import { getCurrentWeather, getForecast, processForecast } from "../services/weatherApi";

const FEATURED = ["Phnom Penh", "Siem Reap"];

function ForecastSection() {
  const phnomPenh = cambodiaCities.find((c) => c.name === "Phnom Penh");
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getForecast(phnomPenh.lat, phnomPenh.lon)
      .then((f) => setForecast(processForecast(f)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="glass-card rounded-2xl p-6">
        <div className="skeleton h-4 w-32 mb-4"></div>
        <div className="flex gap-3 overflow-hidden">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="skeleton h-24 w-16 rounded-xl flex-shrink-0"></div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="glass-card rounded-2xl p-6">
      <p className="text-white/40 text-xs mb-1">Based on Phnom Penh</p>
      <WeeklyForecast forecast={forecast} />
    </div>
  );
}

export default function Home() {
  const featured = FEATURED.map((name) => cambodiaCities.find((c) => c.name === name));

  return (
    <div className="bg-khmer min-h-screen">
      {/* Hero bg mountain silhouette */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='rgba(255,255,255,0.02)' d='M0,224L60,208C120,192,240,160,360,170.7C480,181,600,235,720,234.7C840,235,960,181,1080,165.3C1200,149,1320,171,1380,181.3L1440,192L1440,320L0,320Z'/%3E%3C/svg%3E")`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom",
          backgroundSize: "100%",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 py-10 space-y-10">
        {/* Hero */}
        <div className="text-center space-y-3 pt-4">
          <p className="text-white/30 text-xs uppercase tracking-[0.25em] font-medium">
            Real-time weather · Cambodia
          </p>
          <h1
            className="text-white text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            What's the weather
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {" "}today?
            </span>
          </h1>
          <p className="text-white/40 text-sm">Search any Cambodian city for live weather</p>
        </div>

        {/* Search */}
        <SearchBar />

        {/* Featured cards */}
        <div>
          <h2
            className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Featured Cities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featured.map((city) => (
              <WeatherCard key={city.name} city={city} />
            ))}
          </div>
        </div>

        {/* Weekly Forecast */}
        <div>
          <h2
            className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Weekly Outlook
          </h2>
          <ForecastSection />
        </div>

        {/* All cities grid */}
        <div>
          <h2
            className="text-white/50 text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            All Provinces
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {cambodiaCities.map((city) => (
              <a
                key={city.name}
                href={`/weather/${city.name.toLowerCase().replace(/\s+/g, "-").replace(/[éèê]/g, "e")}`}
                className="glass rounded-xl px-3 py-2.5 flex items-center gap-2 hover:bg-white/10 transition-all duration-200 group"
              >
                <span className="text-blue-400/60 text-sm">📍</span>
                <div>
                  <p className="text-white/80 text-xs font-medium group-hover:text-white transition-colors">
                    {city.name}
                  </p>
                  <p className="text-white/30 text-[10px]">{city.province}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <footer className="text-center text-white/20 text-xs pb-6 pt-4">
          KonKhmerWeather — Powered by OpenWeather API
        </footer>
      </div>
    </div>
  );
}
