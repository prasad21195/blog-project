/**
 * ProtectedRoute.jsx - Guards routes that require login.
 * 
 * If user is NOT logged in and tries to visit /create or /edit,
 * they get redirected to the login page.
 */
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ user, children }) {
  // If no user is logged in, redirect to login page
  if (!user) {
    return <Navigate to="/login" />;
  }

  // If user IS logged in, show the page
  return children;
}

export default ProtectedRoute;
