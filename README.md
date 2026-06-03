# 🗺️ NearVibe — Smart Nearby Place Recommender

A mood-based place recommender built with **React** and **Google Maps / Places API**.
Pick a vibe → get nearby spots with distance, rating, opening hours, and filters.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
cd nearvibe
npm install
```

### 2. Add your Google Maps API Key

Open `public/index.html` and replace `YOUR_GOOGLE_MAPS_API_KEY`:

```html
<script
  src="https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places,geometry&callback=initMap"
```

> **Get a key:** https://console.cloud.google.com
> Enable these APIs in your project:
> - Maps JavaScript API
> - Places API (New)  ← or legacy Places API
> - Geocoding API (optional, for address lookup)

### 3. Run the app
```bash
npm start
```

App opens at **http://localhost:3000** 🎉

---

## 🧩 Features

| Feature | Details |
|---|---|
| **5 Mood filters** | Work · Date · Quick · Bite · Budget |
| **Radius selector** | 500m · 1km · 2km · 5km |
| **Sort by** | Distance or Rating |
| **Open now** toggle | Filter to currently-open places |
| **Place cards** | Rating · Distance bar · Price · Tags · Click to expand |
| **Google Map** | Dark-themed map with numbered markers |
| **Demo mode** | Works without API key using sample data |
| **Responsive** | Mobile layout with list/map toggle |

---

## 📁 Project Structure

```
nearvibe/
├── public/
│   └── index.html          ← Add your API key here
├── src/
│   ├── components/
│   │   ├── MoodSelector.jsx / .css
│   │   ├── FilterBar.jsx   / .css
│   │   ├── PlaceCard.jsx   / .css
│   │   └── MapView.jsx     / .css
│   ├── hooks/
│   │   ├── useGeolocation.js   ← navigator.geolocation
│   │   └── useNearbyPlaces.js  ← Places API + demo fallback
│   ├── utils/
│   │   ├── moodConfig.js       ← mood → keyword mapping + demo data
│   │   └── sortFilter.js       ← Haversine, sorting, filtering
│   ├── App.jsx
│   ├── App.css
│   └── index.js
└── package.json
```

---

## 🎨 Mood → Places API Mapping

| Mood | Keywords | Min Rating | Price |
|---|---|---|---|
| Work | cafe wifi, coworking | 3.8 | Any |
| Date | romantic restaurant, rooftop bar | 4.2 | ₹₹+ |
| Quick | fast food, takeaway | 3.5 | ₹ |
| Bite | restaurant, food | 4.0 | Any |
| Budget | cheap eats, street food | 3.5 | ₹ |

---

## 🛠️ Customisation

**Add a new mood** — edit `src/utils/moodConfig.js`:
```js
export const MOOD_CONFIG = {
  ...existing,
  chill: {
    keywords: ["park", "garden", "outdoor lounge"],
    type: "park",
    minRating: 3.5,
    priceLevel: [0, 1],
    rankBy: "distance",
    description: "Relaxing outdoor spots",
    emoji: "🌿",
    color: "#34D399",
  },
};
```

**Change demo data** — edit `DEMO_PLACES` in the same file.

---

## ⚡ Tech Stack

- **React 18** with hooks
- **Google Maps JavaScript API**
- **Google Places API** (nearbySearch)
- **Haversine formula** for distance calculation
- **CSS custom properties** for theming
- **Google Fonts** (Syne + DM Sans)

---

Built with ❤️ — NearVibe 2025
