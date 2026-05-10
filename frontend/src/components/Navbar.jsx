/**
 * Navbar.jsx - Navigation bar shown on every page.
 * 
 * Shows:
 * - Logo/brand name
 * - Links to Home, Create Post
 * - Login/Signup buttons (if not logged in)
 * - Username and Logout button (if logged in)
 */
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  // Handle logout
  const handleLogout = () => {
    // Remove tokens from localStorage
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    // Clear user state
    setUser(null);
    // Go to home page
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✍️</span>
          BlogVerse
        </Link>

        {/* Navigation Links */}
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>

          {user ? (
            <>
              {/* Show these only when logged in */}
              <Link to="/create" className="nav-link nav-link-create">
                + New Post
              </Link>
              <span className="nav-user">Hi, {user.username}!</span>
              <button onClick={handleLogout} className="btn btn-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Show these when NOT logged in */}
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
