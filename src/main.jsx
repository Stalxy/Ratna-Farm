import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { KeranjangProvider } from './context/KeranjangContext'
import { PesananProvider } from './context/PesananContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <KeranjangProvider>
        <PesananProvider>
          <App />
        </PesananProvider>
      </KeranjangProvider>
    </BrowserRouter>
  </StrictMode>,
)