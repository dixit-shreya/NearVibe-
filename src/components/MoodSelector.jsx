import React from "react";
import { MOOD_CONFIG } from "../utils/moodConfig";
import "./MoodSelector.css";

export default function MoodSelector({ activeMood, onChange }) {
  return (
    <div className="mood-grid">
      {Object.entries(MOOD_CONFIG).map(([key, cfg]) => (
        <button
          key={key}
          className={`mood-btn ${activeMood === key ? "active" : ""}`}
          onClick={() => onChange(key)}
          style={activeMood === key ? { "--mood-color": cfg.color } : {}}
        >
          <span className="mood-emoji" role="img" aria-label={key}>
            {cfg.emoji}
          </span>
          <span className="mood-key">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
          <span className="mood-desc">{cfg.description}</span>
          {activeMood === key && <span className="mood-bar" />}
        </button>
      ))}
    </div>
  );
}
