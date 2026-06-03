// ─── Distance Calculation (Haversine) ────────────────────────────────────────
export function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000; // Earth radius in metres
  const toRad = (x) => (x * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─── Format distance for display ─────────────────────────────────────────────
export function formatDist(metres) {
  if (metres < 1000) return `${Math.round(metres)}m`;
  return `${(metres / 1000).toFixed(1)} km`;
}

// ─── Format price level ───────────────────────────────────────────────────────
export function formatPrice(level) {
  if (level === null || level === undefined) return "";
  const symbols = ["Free", "₹", "₹₹", "₹₹₹", "₹₹₹₹"];
  return symbols[level] ?? "";
}

// ─── Star string ──────────────────────────────────────────────────────────────
export function ratingStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  return "★".repeat(full) + (half ? "½" : "");
}

// ─── Sort places ──────────────────────────────────────────────────────────────
export function sortPlaces(places, sortBy) {
  return [...places].sort((a, b) => {
    if (sortBy === "distance") return (a.dist ?? 0) - (b.dist ?? 0);
    if (sortBy === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
    return 0;
  });
}

// ─── Filter by radius and mood constraints ───────────────────────────────────
export function filterPlaces(places, { radius, minRating, priceLevel }) {
  return places.filter((p) => {
    if (radius && p.dist > radius) return false;
    if (minRating && (p.rating ?? 0) < minRating) return false;
    if (priceLevel && !priceLevel.includes(p.price_level)) return false;
    return true;
  });
}
