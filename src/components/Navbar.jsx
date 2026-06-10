import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="glass sticky top-0 z-40 px-4 md:px-8 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-lg shadow-lg shadow-blue-500/25">
            ⛅
          </div>
          <span
            className="text-white font-bold text-xl tracking-tight"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Kon<span className="text-blue-400">Khmer</span>Weather
          </span>
        </Link>

        {/* Cambodia Flag */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
            <CambodiaFlag />
            <span className="text-white/70 text-xs font-medium hidden sm:block">Cambodia</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

function CambodiaFlag() {
  return (
    <svg
      width="24"
      height="16"
      viewBox="0 0 36 24"
      xmlns="http://www.w3.org/2000/svg"
      className="rounded-sm overflow-hidden shadow-sm"
    >
      {/* Blue stripes top and bottom */}
      <rect width="36" height="24" fill="#032EA1" />
      <rect y="6" width="36" height="12" fill="#E00025" />
      {/* Angkor Wat simplified */}
      <g fill="white" transform="translate(10, 6)">
        {/* Center tower */}
        <rect x="7" y="1" width="2" height="8" />
        <rect x="6" y="3" width="4" height="6" />
        <polygon points="8,0 6,3 10,3" />
        {/* Left tower */}
        <rect x="2" y="3" width="2" height="6" />
        <rect x="1" y="4" width="4" height="5" />
        <polygon points="3,2 1,4 5,4" />
        {/* Right tower */}
        <rect x="12" y="3" width="2" height="6" />
        <rect x="11" y="4" width="4" height="5" />
        <polygon points="13,2 11,4 15,4" />
        {/* Base */}
        <rect x="0" y="9" width="16" height="1" />
      </g>
    </svg>
  );
}
