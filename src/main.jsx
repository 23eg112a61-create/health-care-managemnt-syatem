import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AuthProvider from './context/AuthContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: 'rgba(10,10,18,.95)',
              color: 'rgb(226 232 240)',
              border: '1px solid rgba(168,85,247,.35)',
              boxShadow:
                '0 0 0 1px rgba(168,85,247,.35), 0 0 24px rgba(168,85,247,.15)',
            },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  </StrictMode>,
)
