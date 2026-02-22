import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { registerServiceWorker } from './registerSW.js'
import { initializeDemoData } from './utils/demoData.js'

// Initialize demo data before React renders
initializeDemoData();

// Register service worker for PWA
registerServiceWorker();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)