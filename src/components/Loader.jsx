export default function Loader({ variant = "card" }) {
  if (variant === "fullpage") {
    return (
      <div className="flex flex-col items-center justify-center min-h-64 gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-2 border-white/10"></div>
          <div className="absolute inset-0 rounded-full border-2 border-t-blue-400 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
        </div>
        <p className="text-white/50 text-sm tracking-widest uppercase">Fetching weather</p>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="skeleton h-6 w-32"></div>
          <div className="skeleton h-4 w-24"></div>
        </div>
        <div className="skeleton h-16 w-16 rounded-full"></div>
      </div>
      <div className="skeleton h-12 w-24"></div>
      <div className="skeleton h-4 w-20"></div>
      <div className="grid grid-cols-2 gap-3 mt-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton h-14 w-full rounded-xl"></div>
        ))}
      </div>
    </div>
  );
}
