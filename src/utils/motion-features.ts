import { domMax } from 'framer-motion'

/**
 * Lazily-loaded feature bundle for LazyMotion. Kept in its own module so the
 * (heavy) layout-projection engine is code-split into a separate chunk and
 * streamed in *after* first paint, rather than blocking initial render.
 */
export default domMax
