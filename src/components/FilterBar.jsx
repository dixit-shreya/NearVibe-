import React from "react";
import "./FilterBar.css";

const RADIUS_OPTIONS = [
  { label: "500 m", value: 500 },
  { label: "1 km", value: 1000 },
  { label: "2 km", value: 2000 },
  { label: "5 km", value: 5000 },
];

export default function FilterBar({ radius, onRadiusChange, sortBy, onSortChange, onlyOpen, onOnlyOpenChange }) {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <span className="filter-label">Radius</span>
        <div className="pill-row">
          {RADIUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`pill ${radius === opt.value ? "active" : ""}`}
              onClick={() => onRadiusChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-divider" />

      <div className="filter-group">
        <span className="filter-label">Sort by</span>
        <div className="pill-row">
          <button
            className={`pill ${sortBy === "distance" ? "active" : ""}`}
            onClick={() => onSortChange("distance")}
          >
            📍 Distance
          </button>
          <button
            className={`pill ${sortBy === "rating" ? "active" : ""}`}
            onClick={() => onSortChange("rating")}
          >
            ⭐ Rating
          </button>
        </div>
      </div>

      <div className="filter-divider" />

      <button
        className={`pill toggle-pill ${onlyOpen ? "active" : ""}`}
        onClick={() => onOnlyOpenChange(!onlyOpen)}
      >
        {onlyOpen ? "🟢 Open now" : "🔘 Open now"}
      </button>
    </div>
  );
}
