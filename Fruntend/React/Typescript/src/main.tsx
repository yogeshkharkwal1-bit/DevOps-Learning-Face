// Note: StrictMode double-invokes renders in dev to catch bugs — does not affect production
import { StrictMode } from 'react'
// Note: createRoot is the modern React 18 entry — replaces the legacy ReactDOM.render
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Note: Attaches the React tree to the <div id="root"> in index.html — the app's mount point
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
