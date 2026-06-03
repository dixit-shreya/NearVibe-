import React, { useState, useMemo } from "react";
import MoodSelector from "./components/MoodSelector";
import FilterBar from "./components/FilterBar";
import PlaceCard from "./components/PlaceCard";
import MapView from "./components/MapView";
import { useGeolocation } from "./hooks/useGeolocation";
import { useNearbyPlaces } from "./hooks/useNearbyPlaces";
import { sortPlaces, filterPlaces } from "./utils/sortFilter";
import { MOOD_CONFIG } from "./utils/moodConfig";
import "./App.css";

const mapsLoaded = () => {
  try { return window.googleMapsReady === true; }
  catch(e) { return false; }
};

export default function App() {
  const [mood, setMood]       = useState("work");
  const [radius, setRadius]   = useState(1000);
  const [sortBy, setSortBy]   = useState("distance");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [view, setView]       = useState("list");

  const { location, error: geoError } = useGeolocation();
  const { places, loading }           = useNearbyPlaces(mood, radius, location);

  const config = MOOD_CONFIG[mood] || MOOD_CONFIG["work"];

  const filtered = useMemo(() => {
    let result = filterPlaces(places, {
      radius,
      minRating: config.minRating,
      priceLevel: config.priceLevel,
    });
    if (onlyOpen) result = result.filter((p) => p.opening_hours?.open_now);
    return sortPlaces(result, sortBy);
  }, [places, radius, sortBy, onlyOpen, config]);

  const moodLabels = {
    work: "productive", date: "romantic",
    quick: "speedy",    bite: "foodie", budget: "savvy",
  };

  function openInMaps(place) {
    if (place.place_id && !place.place_id.startsWith("demo")) {
      window.open(`https://www.google.com/maps/place/?q=place_id:${place.place_id}`, "_blank");
    } else if (location) {
      const q = encodeURIComponent(place.name + " " + (place.vicinity || ""));
      window.open(`https://www.google.com/maps/search/${q}/@${location.lat},${location.lng},15z`, "_blank");
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">near<span>vibe</span></div>
        <div className="topbar-right">
          <div className="location-chip">
            <span>📍</span>
            <span className="location-text">
              {geoError ? "New Delhi (demo)" : location ? "Your location" : "Locating…"}
            </span>
          </div>
          <div className="view-toggle">
            <button className={view === "list" ? "active" : ""} onClick={() => setView("list")}>≡ List</button>
            <button className={view === "map"  ? "active" : ""} onClick={() => setView("map")}>🗺 Map</button>
          </div>
        </div>
      </header>

      {!mapsLoaded() && (
        <div className="banner demo-banner">
          🚀 <strong>Demo mode</strong> — add your Google Maps API key in <code>public/index.html</code> for real places.
        </div>
      )}
      {geoError && <div className="banner geo-banner">📍 {geoError}</div>}

      <main className="main-body">
        <div className="panel-left">
          <div className="prompt">
            Find your{" "}
            <em className="prompt-mood" style={{ color: config.color }}>
              {moodLabels[mood]}
            </em>{" "}
            spot
          </div>

          <MoodSelector activeMood={mood} onChange={setMood} />

          <FilterBar
            radius={radius}       onRadiusChange={setRadius}
            sortBy={sortBy}       onSortChange={setSortBy}
            onlyOpen={onlyOpen}   onOnlyOpenChange={setOnlyOpen}
          />

          <div className="results-header">
            <span className="results-count">
              {loading ? "Searching…" : `${filtered.length} spot${filtered.length !== 1 ? "s" : ""} found`}
            </span>
            <span className="results-sub">{config.description}</span>
          </div>

          {loading && (
            <div className="skeleton-list">
              {[1,2,3].map(i => (
                <div className="skeleton-card" key={i}>
                  <div className="sk-thumb" />
                  <div className="sk-lines">
                    <div className="sk-line w70" /><div className="sk-line w50" /><div className="sk-line w40" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <p>No places found. Try a wider radius.</p>
            </div>
          )}

          {!loading && view === "list" && (
            <div className="place-list">
              {filtered.map((place, i) => (
                <PlaceCard key={place.place_id || i} place={place} rank={i} onOpenMaps={openInMaps} />
              ))}
            </div>
          )}
        </div>

        <div className={`panel-right ${view === "map" ? "panel-visible" : ""}`}>
          <MapView location={location} places={filtered} selectedMoodColor={config.color} />
        </div>
      </main>

      <footer className="app-footer">
        Built with React + Google Maps Places API · NearVibe 2025
      </footer>
    </div>
  );
}
