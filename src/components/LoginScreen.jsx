import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './LoginScreen.css';

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      login(username.trim());
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card fade-in">
        <h1>Welcome to CodeLeap network!</h1>
        <p className="text-secondary">Please enter your username to continue</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoFocus
              required
            />
          </div>
          <button type="submit" className="primary" disabled={!username.trim()}>
            Enter
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
