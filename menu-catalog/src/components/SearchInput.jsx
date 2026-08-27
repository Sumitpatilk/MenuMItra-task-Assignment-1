import React from "react";

/**
 * SearchInput – A controlled text input for real-time dish name filtering.
 * Props:
 *   value       {string}   – controlled input value (from parent state)
 *   onChange    {Function} – callback that receives the new string value
 */
export default function SearchInput({ value, onChange }) {
  return (
    <div className="search-wrapper">
      <span className="search-icon" aria-hidden="true">🔍</span>
      <input
        id="dish-search"
        type="text"
        className="search-input"
        placeholder="Search dishes by name…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search dishes"
        autoComplete="off"
        spellCheck="false"
      />
      {value && (
        <button
          className="search-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}
