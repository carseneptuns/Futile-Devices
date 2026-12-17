import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '@fontsource/libre-franklin/400.css'
import '@fontsource/libre-franklin/400-italic.css'
import '@fontsource/libre-franklin/500.css'
import '@fontsource/libre-franklin/700.css'
import '@fontsource/courier-prime/400.css'

import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
