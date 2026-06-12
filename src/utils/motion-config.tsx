import type { ReactNode } from 'react'
import { LazyMotion, MotionConfig } from 'framer-motion'

/**
 * App-wide motion provider.
 *
 * - `LazyMotion` ships only the lightweight `m` core in the initial bundle and
 *   *asynchronously* loads the full DOM feature pack (`domMax`, including the
 *   layout-projection engine the filter pill / grid reflow need) after first
 *   paint via the dynamic import below. Components must use `m` (not `motion`);
 *   `strict` throws if any `motion.*` is left behind so regressions surface in dev.
 * - `MotionConfig reducedMotion="user"` honours the OS "reduce motion" setting
 *   for every animation, satisfying WCAG 2.3.3 without per-component code.
 */
const loadFeatures = () => import('./motion-features').then((res) => res.default)

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
