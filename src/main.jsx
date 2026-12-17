import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { KeranjangProvider } from './context/KeranjangContext'
import { PesananProvider } from './context/PesananContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <KeranjangProvider>
          <PesananProvider>
            <App />
          </PesananProvider>
        </KeranjangProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)