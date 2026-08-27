import React from "react";

const FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "🥦 Veg", value: "veg" },
  { label: "🍗 Non-Veg", value: "non-veg" },
];

/**
 * FilterBar – Renders the three food-type filter buttons.
 * Props:
 *   activeFilter  {string}   – currently active filter value ("all" | "veg" | "non-veg")
 *   onFilterChange {Function} – callback invoked with the new filter value
 */
export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <div className="filter-bar" role="group" aria-label="Food type filter">
      {FILTER_OPTIONS.map(({ label, value }) => (
        <button
          key={value}
          className={`filter-btn ${activeFilter === value ? "filter-btn--active" : ""}`}
          onClick={() => onFilterChange(value)}
          aria-pressed={activeFilter === value}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
