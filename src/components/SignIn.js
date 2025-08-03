import React, { useState } from 'react';

const SignIn = ({ onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      alert(`Welcome, ${username}! (This is a demo sign-in)`);
      onClose();
    } else {
      setError('Please enter username and password');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-title"
      tabIndex={-1}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100vw', height: '100vh',
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1100,
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: 'white',
          padding: '30px',
          borderRadius: '15px',
          width: '320px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.3)',
          color: '#222',
        }}
      >
        <h2 id="signin-title" style={{ marginBottom: '20px', fontFamily: "'Brush Script MT', cursive" }}>Sign In</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <label htmlFor="username" style={{ display: 'block', marginBottom: '6px' }}>
          Username
        </label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={e => setUsername(e.target.value)}
          style={{ width: '100%', padding: '8px 10px', marginBottom: '15px', borderRadius: '6px', border: '1px solid #ccc' }}
          required
        />

        <label htmlFor="password" style={{ display: 'block', marginBottom: '6px' }}>
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          style={{ width: '100%', padding: '8px 10px', marginBottom: '20px', borderRadius: '6px', border: '1px solid #ccc' }}
          required
        />

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '25px',
            border: 'none',
            backgroundColor: '#ff6347',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={onClose}
          style={{
            marginTop: '10px',
            background: 'transparent',
            border: 'none',
            color: '#888',
            cursor: 'pointer',
            textDecoration: 'underline',
            fontSize: '0.9rem',
          }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default SignIn;