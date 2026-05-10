/**
 * App.jsx - Root component of the React app.
 * 
 * Handles:
 * - Routing (which page to show for which URL)
 * - User authentication state
 * - Layout (Navbar on every page)
 */
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { getCurrentUser } from './services/api';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import BlogDetailPage from './pages/BlogDetailPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CreatePostPage from './pages/CreatePostPage';
import EditPostPage from './pages/EditPostPage';

function App() {
  const [user, setUser] = useState(null);       // Current logged-in user
  const [loading, setLoading] = useState(true);  // Loading state on startup

  // On app start, check if user is already logged in (has token)
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const response = await getCurrentUser();
          setUser(response.data);
        } catch (err) {
          // Token expired or invalid — clear it
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
        <p>Loading BlogVerse...</p>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="app">
        <Navbar user={user} setUser={setUser} />

        <main className="main-content">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/post/:id" element={<BlogDetailPage user={user} />} />
            <Route path="/login" element={<LoginPage setUser={setUser} />} />
            <Route path="/signup" element={<SignupPage setUser={setUser} />} />

            {/* Protected Routes — must be logged in */}
            <Route
              path="/create"
              element={
                <ProtectedRoute user={user}>
                  <CreatePostPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit/:id"
              element={
                <ProtectedRoute user={user}>
                  <EditPostPage />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
