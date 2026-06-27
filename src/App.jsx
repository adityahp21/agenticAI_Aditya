import { useState } from 'react';

function App() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (event) => {
    event.preventDefault();

    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setUser({ name: username.trim() });
    setUsername('');
    setPassword('');
    setError('');
  };

  const handleLogout = () => {
    setUser(null);
    setError('');
  };

  return (
    <div className="app-shell">
      <div className="card">
        <h1>React Auth Demo</h1>

        {user ? (
          <div className="welcome-screen">
            <p>Welcome, <strong>{user.name}</strong>!</p>
            <button className="primary-button" onClick={handleLogout}>
              Log out
            </button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleLogin}>
            <label>
              Username
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="Enter username"
              />
            </label>

            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
              />
            </label>

            {error && <div className="error-message">{error}</div>}

            <button className="primary-button" type="submit">
              Log in
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;
