import React from 'react';

const FoodItem = ({ food, addToCart }) => {
  return (
    <div className="food-item">
      <img
        src={`${process.env.PUBLIC_URL}/images/${food.image}`}
        alt={food.name}
        loading="lazy"
        width={200}
        height={150}
        style={{ objectFit: 'cover', borderRadius: '8px' }}
      />
      <h3>{food.name}</h3>
      <p>{food.description}</p>
      <p><strong>${food.price.toFixed(2)}</strong></p>
      <button onClick={() => addToCart(food)}>Add to Cart</button>
    </div>
  );
};

export default FoodItem;