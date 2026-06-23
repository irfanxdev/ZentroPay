import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'

const storedTheme = localStorage.getItem('zentropay-theme')
const preferDark = window.matchMedia?.('(prefers-color-scheme: dark)')?.matches
const theme = storedTheme || (preferDark ? 'dark' : 'light')

if (theme === 'light') {
  document.documentElement.classList.add('light')
} else {
  document.documentElement.classList.remove('light')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
