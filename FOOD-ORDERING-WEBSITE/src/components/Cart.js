import React from 'react';

const Cart = ({ cartItems, removeFromCart, onClose }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="cart"
      style={{
        position: 'fixed',
        top: '60px',
        right: '20px',
        width: '320px',
        maxHeight: '70vh',
        overflowY: 'auto',
        zIndex: 1000,
      }}
    >
      <button
        onClick={onClose}
        aria-label="Close cart"
        style={{
          float: 'right',
          fontSize: '1.3rem',
          border: 'none',
          background: 'transparent',
          cursor: 'pointer',
        }}
      >
        ×
      </button>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name} x {item.quantity} - ${ (item.price * item.quantity).toFixed(2)}
              <button onClick={() => removeFromCart(item.id)} aria-label={`Remove one ${item.name}`}>Remove</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total.toFixed(2)}</h3>
      <button
        disabled={cartItems.length === 0}
        onClick={() => alert('Checkout feature coming soon!')}
        style={{
          padding: '10px 20px',
          width: '100%',
          borderRadius: '30px',
          backgroundColor: '#ff6347',
          border: 'none',
          color: 'white',
          fontWeight: 'bold',
          cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer',
          opacity: cartItems.length === 0 ? 0.5 : 1,
        }}
        aria-disabled={cartItems.length === 0}
      >
        Checkout
      </button>
    </div>
  );
};

export default Cart;