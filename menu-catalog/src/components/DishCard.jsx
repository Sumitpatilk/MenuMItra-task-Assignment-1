import React from "react";

/**
 * DishCard – Displays a single dish with its details and a veg/non-veg badge.
 */
export default function DishCard({ dish }) {
  const isVeg = dish.type === "veg";

  return (
    <div className="dish-card">
      {/* Veg / Non-Veg badge */}
      <span className={`badge ${isVeg ? "badge-veg" : "badge-nonveg"}`}>
        <span className="badge-dot" />
        {isVeg ? "Veg" : "Non-Veg"}
      </span>

      <div className="dish-card-body">
        <h3 className="dish-name">{dish.name}</h3>
        <p className="dish-category">{dish.category}</p>
      </div>

      <div className="dish-card-footer">
        <span className="dish-price">₹{dish.price}</span>
      </div>
    </div>
  );
}
