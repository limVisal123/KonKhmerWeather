import { getWeatherIconUrl, formatDay } from "../services/weatherApi";

export default function WeeklyForecast({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div>
      <h4
        className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3 px-1"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        7-Day Forecast
      </h4>
      <div className="flex gap-3 overflow-x-auto pb-2 forecast-scroll">
        {forecast.map((day, i) => (
          <div
            key={i}
            className="glass-card flex-shrink-0 rounded-xl px-3 py-3 flex flex-col items-center gap-1 min-w-[72px]"
          >
            <p className="text-white/60 text-xs font-medium">
              {formatDay(new Date(day.dt * 1000))}
            </p>
            <img
              src={getWeatherIconUrl(day.icon)}
              alt={day.description}
              className="w-10 h-10"
            />
            <div className="text-center">
              <p className="text-white text-sm font-bold">{day.temp_max}°</p>
              <p className="text-white/40 text-xs">{day.temp_min}°</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
