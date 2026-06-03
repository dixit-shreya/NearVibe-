import { useState, useEffect } from "react";

export function useGeolocation() {
  const [location, setLocation]       = useState(null);
  const [error, setError]             = useState(null);
  const [loading, setLoading]         = useState(true);
  const [locationName, setLocationName] = useState("Locating…");

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation({ lat: 28.6315, lng: 77.2167 });
      setLocationName("New Delhi (demo)");
      setError("Geolocation not supported");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setLocation(coords);
        setLocationName(`${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
        setLoading(false);

        // Try reverse geocode if Maps is loaded
        try {
          if (window.googleMapsReady && window.google) {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ location: coords }, (results, status) => {
              if (status === "OK" && results && results[0]) {
                const parts  = results[0].address_components || [];
                const city   = parts.find(p => p.types.includes("locality"))?.long_name;
                const area   = parts.find(p => p.types.includes("sublocality_level_1"))?.long_name;
                setLocationName(area || city || results[0].formatted_address);
              }
            });
          }
        } catch(e) { /* silent */ }
      },
      (err) => {
        const msgs = {
          1: "Location permission denied",
          2: "Location unavailable",
          3: "Location request timed out",
        };
        setError(msgs[err.code] || "Location error");
        setLocation({ lat: 28.6315, lng: 77.2167 });
        setLocationName("New Delhi (demo)");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);

  return { location, error, loading, locationName };
}
