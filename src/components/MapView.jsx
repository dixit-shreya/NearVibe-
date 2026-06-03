import React, { useEffect, useRef } from "react";
import "./MapView.css";

const mapsReady = () => {
  try { return window.googleMapsReady === true && !!window.google; }
  catch(e) { return false; }
};

export default function MapView({ location, places }) {
  const mapRef       = useRef(null);
  const googleMapRef = useRef(null);
  const markersRef   = useRef([]);

  useEffect(() => {
    if (!mapsReady() || !location || !mapRef.current) return;
    if (googleMapRef.current) return; // already initialized

    googleMapRef.current = new window.google.maps.Map(mapRef.current, {
      center: { lat: location.lat, lng: location.lng },
      zoom: 14,
      styles: DARK_STYLE,
      disableDefaultUI: true,
      zoomControl: true,
    });

    new window.google.maps.Marker({
      position: { lat: location.lat, lng: location.lng },
      map: googleMapRef.current,
      icon: {
        path: window.google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: "#7C6EFA",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2,
      },
      title: "You are here",
    });
  }, [location]);

  useEffect(() => {
    if (!mapsReady() || !googleMapRef.current || !places.length) return;
    markersRef.current.forEach(m => m.setMap(null));
    markersRef.current = [];

    places.slice(0, 10).forEach((place, i) => {
      const lat = place.geometry?.location?.lat?.() ?? (location?.lat + (Math.random()-0.5)*0.01);
      const lng = place.geometry?.location?.lng?.() ?? (location?.lng + (Math.random()-0.5)*0.01);
      if (!lat || !lng) return;

      const marker = new window.google.maps.Marker({
        position: { lat, lng },
        map: googleMapRef.current,
        title: place.name,
        label: { text: `${i+1}`, color: "#fff", fontSize: "11px", fontWeight: "700" },
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 14,
          fillColor: i === 0 ? "#7C6EFA" : "#2A2A3A",
          fillOpacity: 1,
          strokeColor: i === 0 ? "#A89EFA" : "#4A4A6A",
          strokeWeight: 1.5,
        },
      });

      const info = new window.google.maps.InfoWindow({
        content: `<div style="background:#1C1C27;color:#F0EEF8;padding:8px 12px;border-radius:8px;font-family:sans-serif;font-size:13px;">
          <strong>${place.name}</strong><br/>
          ${place.rating ? "⭐ " + place.rating : ""} ${place.dist ? "· " + (place.dist < 1000 ? place.dist + "m" : (place.dist/1000).toFixed(1)+"km") : ""}
        </div>`,
      });
      marker.addListener("click", () => info.open(googleMapRef.current, marker));
      markersRef.current.push(marker);
    });
  }, [places, location]);

  if (!mapsReady()) {
    return (
      <div className="map-placeholder">
        <div className="map-placeholder-inner">
          <span className="map-icon">🗺️</span>
          <p>Map appears here once you add a Google Maps API key</p>
          <a href="https://console.cloud.google.com" target="_blank" rel="noreferrer" className="map-link">
            Get API key →
          </a>
        </div>
      </div>
    );
  }

  return <div className="map-container" ref={mapRef} />;
}

const DARK_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0f0f1a" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0f0f1a" }] },
  { elementType: "labels.text.fill",   stylers: [{ color: "#746bcf" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1c1c2e" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#2c2c44" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#040d15" }] },
  { featureType: "poi",     elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "labels", stylers: [{ visibility: "off" }] },
];
