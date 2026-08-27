import React from "react";
import DishCard from "./DishCard";

/**
 * DishGrid – Renders the grid of matching dishes or an empty-state message.
 * Props:
 *   dishes {Array} – filtered list of dish objects to display
 */
export default function DishGrid({ dishes }) {
  if (dishes.length === 0) {
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <div className="empty-state-icon">🍽️</div>
        <p className="empty-state-text">No dishes found matching your filter.</p>
        <p className="empty-state-sub">Try a different search term or food type.</p>
      </div>
    );
  }

  return (
    <div className="dish-grid" role="list" aria-label="Dish results">
      {dishes.map((dish) => (
        <div key={dish.id} role="listitem">
          <DishCard dish={dish} />
        </div>
      ))}
    </div>
  );
}
