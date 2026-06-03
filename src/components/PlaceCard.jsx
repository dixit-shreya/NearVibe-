import React, { useState } from "react";
import { formatDist, formatPrice, ratingStars } from "../utils/sortFilter";
import "./PlaceCard.css";

export default function PlaceCard({ place, rank, onOpenMaps }) {
  const [expanded, setExpanded] = useState(false);
  const isOpen = place.opening_hours?.open_now;
  const photo = place.photos?.[0]?.getUrl?.({ maxWidth: 400, maxHeight: 200 });

  return (
    <div
      className={`place-card ${rank === 0 ? "top-pick" : ""} ${expanded ? "expanded" : ""}`}
      onClick={() => setExpanded(!expanded)}
    >
      {rank === 0 && <span className="top-badge">✦ Top pick</span>}

      <div className="card-main">
        {/* Left: emoji / photo thumbnail */}
        <div
          className="card-thumb"
          style={photo ? { backgroundImage: `url(${photo})` } : {}}
        >
          {!photo && <span className="card-emoji">{place.emoji ?? "📍"}</span>}
        </div>

        {/* Center: info */}
        <div className="card-info">
          <div className="card-name-row">
            <span className="card-name">{place.name}</span>
            <span className={`open-badge ${isOpen ? "open" : "closed"}`}>
              {isOpen ? "Open" : "Closed"}
            </span>
          </div>

          <div className="card-vicinity">{place.vicinity}</div>

          <div className="card-meta">
            {place.dist !== undefined && (
              <span className="meta-chip">
                📍 {formatDist(place.dist)}
              </span>
            )}
            {place.rating && (
              <span className="meta-chip">
                <span className="stars">{ratingStars(place.rating)}</span>{" "}
                {place.rating.toFixed(1)}
                {place.totalRatings && (
                  <span className="ratings-count">
                    {" "}({place.totalRatings.toLocaleString()})
                  </span>
                )}
              </span>
            )}
            {formatPrice(place.price_level) && (
              <span className="meta-chip price">{formatPrice(place.price_level)}</span>
            )}
          </div>

          {/* Distance bar */}
          <div className="dist-bar">
            <div
              className="dist-fill"
              style={{ width: `${Math.min((place.dist / 5000) * 100, 100)}%` }}
            />
          </div>

          {/* Tags */}
          {place.tags?.length > 0 && (
            <div className="card-tags">
              {place.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Expanded: action buttons */}
      {expanded && (
        <div className="card-actions" onClick={(e) => e.stopPropagation()}>
          <button
            className="action-btn primary"
            onClick={() => onOpenMaps(place)}
          >
            🗺️ Open in Maps
          </button>
          {place.place_id && !place.place_id.startsWith("demo") && (
            <button
              className="action-btn"
              onClick={() =>
                window.open(
                  `https://www.google.com/maps/place/?q=place_id:${place.place_id}`,
                  "_blank"
                )
              }
            >
              🔗 View Details
            </button>
          )}
        </div>
      )}
    </div>
  );
}
