// Import StrictMode to highlight potential side effects and deprecated patterns during development
import { StrictMode } from 'react'
// Import createRoot from React 18+ DOM client API to mount the React tree into the browser DOM
import { createRoot } from 'react-dom/client'
// Load global stylesheet so base styles and resets apply across the entire application
import './index.css'
// Import the root App component containing routing, navigation, and page views
import App from './App.tsx'

// Locate the <div id="root"> element in index.html (the `!` non-null assertion tells TypeScript it exists)
// and render the application wrapped in <StrictMode>
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)