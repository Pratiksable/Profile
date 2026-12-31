import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/fraunces/600.css'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built page already contains the text (scripts/prerender.mjs); the dev server's does not
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
