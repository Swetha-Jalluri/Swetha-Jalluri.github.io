/**
 * Main App Component
 * 
 * This is the root component of the portfolio application.
 * It sets up routing, theme, and global scroll behavior.
 */

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

function App() {
  // Initialize dark mode theme
  useTheme();

  useEffect(() => {
    // Enable smooth scrolling throughout the site
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Always start at the top when page loads/refreshes
    window.scrollTo(0, 0);
    
    // Prevent browser from restoring scroll position on refresh
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen dark">
        <Routes>
          {/* Main portfolio page route */}
          <Route path="/" element={
            <>
              <Navbar />
              <HomePage />
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

