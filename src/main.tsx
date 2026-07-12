import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import { AuthProvider } from '@/store/AuthContext'
import { TrackedLinksProvider } from '@/store/TrackedLinksContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <TrackedLinksProvider>
          <App />
          <Toaster position="top-center" />
        </TrackedLinksProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
