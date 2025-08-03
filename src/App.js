import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FoodList from './components/FoodList';
import Cart from './components/Cart';
import SignIn from './components/SignIn';
import { foodItems as allFoods } from './data';
import './styles.css';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFoods, setFilteredFoods] = useState(allFoods);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Filter foods when search term changes
    setFilteredFoods(
      allFoods.filter(food =>
        food.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [searchTerm]);

  useEffect(() => {
    // Apply dark mode class to body
    if (isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const addToCart = (item) => {
    setCart(prevCart => {
      const exists = prevCart.find(i => i.id === item.id);
      if (exists) {
        return prevCart.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prevCart =>
      prevCart
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  return (
    <div className="App" role="main">
      <Header
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onSearch={setSearchTerm}
        onSignInClick={() => setShowSignIn(true)}
        onCartClick={() => setShowCart(true)}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(prev => !prev)}
      />

      {showSignIn && <SignIn onClose={() => setShowSignIn(false)} />}

      {showCart && <Cart cartItems={cart} removeFromCart={removeFromCart} onClose={() => setShowCart(false)} />}

      <FoodList foods={filteredFoods} addToCart={addToCart} />
    </div>
  );
}

export default App;