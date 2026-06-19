import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BasketProvider } from './context/BasketContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BasketProvider>
      <App />
    </BasketProvider>
  </StrictMode>,
)
