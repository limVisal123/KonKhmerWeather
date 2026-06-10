import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { searchCities, cityToSlug } from "../data/cambodiaCities";

export default function SearchBar({ placeholder = "Search a city in Cambodia..." }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const cities = searchCities(query);
    setResults(cities);
    setOpen(cities.length > 0 && focused);
  }, [query, focused]);

  useEffect(() => {
    function handleClick(e) {
      if (
        !inputRef.current?.contains(e.target) &&
        !dropdownRef.current?.contains(e.target)
      ) {
        setOpen(false);
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSelect(city) {
    setQuery(city.name);
    setOpen(false);
    navigate(`/weather/${cityToSlug(city.name)}`);
  }

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div className="relative w-full max-w-xl mx-auto">
      <div
        className={`flex items-center glass rounded-2xl px-4 py-3 gap-3 transition-all duration-200 ${
          focused ? "border-blue-400/50 shadow-lg shadow-blue-500/10" : "border-white/10"
        }`}
        style={{ border: "1px solid" }}
      >
        <svg
          className={`w-5 h-5 flex-shrink-0 transition-colors ${focused ? "text-blue-400" : "text-white/40"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-white placeholder-white/35 outline-none text-sm font-medium"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setOpen(false); }}
            className="text-white/40 hover:text-white/70 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {open && (
        <div
          ref={dropdownRef}
          className="search-dropdown absolute top-full mt-2 w-full rounded-2xl overflow-hidden z-50 shadow-2xl"
        >
          {results.map((city) => (
            <button
              key={city.name}
              onClick={() => handleSelect(city)}
              className="search-item w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-150"
            >
              <span className="text-blue-400/70 text-lg">📍</span>
              <div>
                <p className="text-white text-sm font-medium">{city.name}</p>
                <p className="text-white/40 text-xs">{city.province} Province</p>
              </div>
              <svg
                className="w-4 h-4 text-white/20 ml-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
