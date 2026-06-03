import { useState, useEffect, useRef } from "react";
import { MOOD_CONFIG, DEMO_PLACES } from "../utils/moodConfig";
import { haversineDistance } from "../utils/sortFilter";

export function useNearbyPlaces(mood, radius, location) {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const serviceRef = useRef(null);

  useEffect(() => {
    if (!mood || !location) return;

    const mapsReady = typeof window !== "undefined" && window.googleMapsReady === true;

    if (!mapsReady) {
      // Demo mode — use local sample data
      setLoading(true);
      const timer = setTimeout(() => {
        const demos = (DEMO_PLACES[mood] || []).map((p) => ({ ...p }));
        setPlaces(demos);
        setLoading(false);
      }, 500);
      return () => clearTimeout(timer);
    }

    // Real Places API
    setLoading(true);
    setError(null);

    try {
      if (!serviceRef.current) {
        const div = document.createElement("div");
        const map = new window.google.maps.Map(div);
        serviceRef.current = new window.google.maps.places.PlacesService(map);
      }

      const config = MOOD_CONFIG[mood];
      const center = new window.google.maps.LatLng(location.lat, location.lng);

      const request = {
        location: center,
        radius: Math.min(radius, 50000),
        keyword: config.keywords[0],
        type: config.type,
      };

      serviceRef.current.nearbySearch(request, (results, status) => {
        const OK = window.google.maps.places.PlacesServiceStatus.OK;
        const ZERO = window.google.maps.places.PlacesServiceStatus.ZERO_RESULTS;

        if (status === OK && results) {
          const enriched = results.map((place) => {
            const placeLat = place.geometry.location.lat();
            const placeLng = place.geometry.location.lng();
            const dist = haversineDistance(
              location.lat, location.lng, placeLat, placeLng
            );
            return {
              place_id: place.place_id,
              name: place.name,
              vicinity: place.vicinity,
              rating: place.rating,
              price_level: place.price_level,
              totalRatings: place.user_ratings_total,
              opening_hours: place.opening_hours,
              photos: place.photos,
              dist,
              tags: [],
              emoji: "📍",
            };
          });

          const filtered = enriched.filter((p) => {
            if (config.minRating && (p.rating ?? 0) < config.minRating) return false;
            if (config.priceLevel && !config.priceLevel.includes(p.price_level ?? -1)) return false;
            return true;
          });

          setPlaces(filtered);
        } else if (status === ZERO) {
          setPlaces([]);
        } else {
          setError("Places API: " + status);
          setPlaces(DEMO_PLACES[mood] || []);
        }
        setLoading(false);
      });
    } catch (err) {
      console.error("Places API error:", err);
      setError(err.message);
      setPlaces(DEMO_PLACES[mood] || []);
      setLoading(false);
    }
  }, [mood, radius, location]);

  return { places, loading, error };
}
