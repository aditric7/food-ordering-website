import React, { useState } from 'react';
import { FaHome, FaSearch, FaSignInAlt, FaShoppingCart, FaMoon, FaSun } from 'react-icons/fa';

const Header = ({ cartCount, onSearch, onSignInClick, onCartClick, isDarkMode, toggleDarkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    onSearch(val);
  };

  return (
    <header className="header" role="banner">
      <div className="nav-left">
        <button aria-label="Home" className="icon-button" onClick={() => window.location.reload()}>
          <FaHome />
        </button>
        <h1>React Food App</h1>
      </div>

      <div className="nav-center">
        <FaSearch className="search-icon" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search food..."
          value={searchTerm}
          onChange={handleSearchChange}
          aria-label="Search food items"
        />
      </div>

      <div className="nav-right">
        <button className="icon-button" aria-label="Sign In" onClick={onSignInClick}>
          <FaSignInAlt />
        </button>

        <button className="icon-button" aria-label="Cart" onClick={onCartClick}>
          <FaShoppingCart />
          {cartCount > 0 && <span className="cart-count" aria-live="polite">{cartCount}</span>}
        </button>

        <button
          className="toggle-button"
          onClick={toggleDarkMode}
          aria-label="Toggle light/dark mode"
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>
    </header>
  );
};

export default Header;