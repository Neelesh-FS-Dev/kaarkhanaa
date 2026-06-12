import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}
interface State {
  error: Error | null
}

/**
 * Top-level error boundary. Catches render errors and, importantly, lazy-chunk
 * load failures (which are common immediately after a redeploy because hashed
 * filenames change). On a chunk failure it hard-reloads once to fetch the new
 * asset manifest; otherwise it shows a recoverable fallback.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error) {
    const isChunkError =
      /Loading chunk|dynamically imported module|Importing a module script failed|Failed to fetch/i.test(
        error.message,
      )
    // Recover from stale chunks after a redeploy by reloading once to pick up the
    // new asset manifest. Guard on a recent-reload timestamp (not a permanent
    // flag) so a reload *loop* is prevented while later redeploys in the same
    // session can still self-heal.
    if (isChunkError) {
      const last = Number(sessionStorage.getItem('chunk-reloaded-at') || 0)
      if (Date.now() - last > 10_000) {
        sessionStorage.setItem('chunk-reloaded-at', String(Date.now()))
        window.location.reload()
        return
      }
    }
    // Forward to monitoring (Sentry / Vercel) here when wired up.
    if (import.meta.env.DEV) console.error('ErrorBoundary caught:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center">
          <p className="eyebrow mb-4">Something went wrong</p>
          <h1 className="font-serif text-3xl text-ink sm:text-4xl">
            We hit an unexpected error
          </h1>
          <p className="mt-3 max-w-md text-graphite">
            Please refresh the page. If it keeps happening, contact the studio and
            we&rsquo;ll look into it.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign('/')}
            className="mt-8 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-charcoal"
          >
            Back to home
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
