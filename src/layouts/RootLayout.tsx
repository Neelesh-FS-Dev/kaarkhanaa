import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { m } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'
import { useScrollToTop } from '../hooks'
import { easeLuxe } from '../utils/motion'

function PageFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-sand border-t-bronze" />
    </div>
  )
}

/**
 * Shared shell: fixed navbar, animated page transitions, and footer.
 */
export function RootLayout() {
  const location = useLocation()
  useScrollToTop()

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-1">
        {/* Enter-only page transition, intentionally NOT wrapped in
            AnimatePresence/`mode="wait"`. That pattern relies on an
            onExitComplete callback that does not fire reliably when the incoming
            lazy route suspends, which left the page permanently stuck at
            opacity:0 (blank content under the navbar). Keying the m.div on the
            pathname remounts it per navigation so it always animates from
            initial -> animate on its own; Suspense lives inside so only the
            Outlet suspends while the wrapper stays visible. */}
        <m.div
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeLuxe }}
        >
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </m.div>
      </main>
      <Footer />
    </div>
  )
}
