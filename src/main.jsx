/**
 * Entry Point for React Application
 * 
 * This file initializes the React app and renders it to the DOM.
 * StrictMode helps identify potential problems during development.
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css' // Import global styles

// Create root and render the App component
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

