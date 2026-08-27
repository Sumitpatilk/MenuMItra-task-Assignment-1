import { useState, useMemo } from "react";
import SearchInput from "./components/SearchInput";
import FilterBar  from "./components/FilterBar";
import DishGrid   from "./components/DishGrid";
import { DISHES } from "./data/dishesData";
import "./App.css";

/**
 * App – Root component.
 *
 * State architecture:
 *   searchQuery  {string}  – controlled input value, drives name-based filtering
 *   activeFilter {string}  – "all" | "veg" | "non-veg", drives type-based filtering
 *
 * Derived state (useMemo):
 *   filteredDishes – computed from DISHES, searchQuery, and activeFilter.
 *   No additional state is needed; derived values are kept out of state to
 *   prevent stale-state bugs and keep the update logic in a single place.
 */
export default function App() {
  const [searchQuery,  setSearchQuery]  = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  // Derive filtered list — recalculates only when searchQuery or activeFilter changes
  const filteredDishes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return DISHES.filter((dish) => {
      // 1. Name search (case-insensitive)
      const matchesSearch = dish.name.toLowerCase().includes(query);

      // 2. Type filter
      const matchesFilter =
        activeFilter === "all" || dish.type === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-logo">
          <span className="logo-icon">🍴</span>
          <span className="logo-text">MenuMitra</span>
        </div>
        <p className="header-tagline">Explore our delicious menu</p>
      </header>

      {/* ── Controls ── */}
      <main className="app-main">
        <section className="controls-section" aria-label="Search and filter controls">
          <SearchInput value={searchQuery} onChange={setSearchQuery} />
          <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        </section>

        {/* Result count */}
        <p className="result-count" aria-live="polite">
          {filteredDishes.length === 0
            ? "No results"
            : `Showing ${filteredDishes.length} of ${DISHES.length} dish${filteredDishes.length !== 1 ? "es" : ""}`}
        </p>

        {/* ── Dish Grid ── */}
        <DishGrid dishes={filteredDishes} />
      </main>
    </div>
  );
}
