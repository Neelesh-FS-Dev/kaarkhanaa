import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './index.css'
import { AppRoutes } from './routes'
import { MotionProvider } from './utils/motion-config'
import { ErrorBoundary } from './components/ErrorBoundary'
import { SupabaseProvider } from './context/SupabaseContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <MotionProvider>
          <SupabaseProvider>
            <AppRoutes />
          </SupabaseProvider>
        </MotionProvider>
      </BrowserRouter>
      <Analytics />
      <SpeedInsights />
    </ErrorBoundary>
  </StrictMode>,
)
