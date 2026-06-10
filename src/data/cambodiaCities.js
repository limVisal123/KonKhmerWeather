export const cambodiaCities = [
  { name: "Phnom Penh", lat: 11.5564, lon: 104.9282, province: "Capital" },
  { name: "Siem Reap", lat: 13.3671, lon: 103.8448, province: "Siem Reap" },
  { name: "Sihanoukville", lat: 10.6278, lon: 103.5226, province: "Preah Sihanouk" },
  { name: "Svay Rieng", lat: 11.0878, lon: 105.7993, province: "Svay Rieng" },
  { name: "Kampot", lat: 10.6167, lon: 104.1833, province: "Kampot" },
  { name: "Kampong Cham", lat: 11.9896, lon: 105.4637, province: "Kampong Cham" },
  { name: "Kampong Thom", lat: 12.7111, lon: 104.8897, province: "Kampong Thom" },
  { name: "Koh Kong", lat: 11.6167, lon: 102.9833, province: "Koh Kong" },
  { name: "Battambang", lat: 13.0957, lon: 103.2022, province: "Battambang" },
  { name: "Kratié", lat: 12.4883, lon: 106.0186, province: "Kratié" },
  { name: "Kandal", lat: 11.2206, lon: 105.1259, province: "Kandal" },
  { name: "Takéo", lat: 10.9896, lon: 104.7997, province: "Takéo" },
  { name: "Prey Veng", lat: 11.4863, lon: 105.3253, province: "Prey Veng" },
  { name: "Pursat", lat: 12.5388, lon: 103.9193, province: "Pursat" },
  { name: "Banteay Meanchey", lat: 13.5944, lon: 103.4878, province: "Banteay Meanchey" },
  { name: "Mondulkiri", lat: 12.4619, lon: 107.1881, province: "Mondulkiri" },
  { name: "Ratanakiri", lat: 13.7368, lon: 107.0046, province: "Ratanakiri" },
  { name: "Stung Treng", lat: 13.5264, lon: 105.9699, province: "Stung Treng" },
  { name: "Pailin", lat: 12.8491, lon: 102.6091, province: "Pailin" },
  { name: "Kep", lat: 10.4833, lon: 104.3167, province: "Kep" },
];

export function searchCities(query) {
  if (!query || query.trim() === "") return [];
  const q = query.toLowerCase().trim();
  return cambodiaCities.filter(city =>
    city.name.toLowerCase().includes(q)
  ).slice(0, 7);
}

export function cityToSlug(name) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[éèê]/g, "e");
}

export function slugToCity(slug) {
  const normalized = slug.toLowerCase();
  return cambodiaCities.find(city =>
    cityToSlug(city.name) === normalized ||
    city.name.toLowerCase() === normalized ||
    city.name.toLowerCase().replace(/\s+/g, "-") === normalized
  );
}
