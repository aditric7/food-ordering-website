import React from 'react';
import FoodItem from './FoodItem';

const FoodList = ({ foods, addToCart }) => {
  return (
    <section className="food-list" aria-label="Available food items">
      {foods.length === 0 ? (
        <p>No food items found.</p>
      ) : (
        foods.map(food => (
          <FoodItem key={food.id} food={food} addToCart={addToCart} />
        ))
      )}
    </section>
  );
};

export default FoodList;