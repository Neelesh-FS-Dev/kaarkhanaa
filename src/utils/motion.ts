import type { Variants } from 'framer-motion'

/** Luxe easing curve reused across the site. */
export const easeLuxe = [0.16, 1, 0.3, 1] as const

/** Fade up — the workhorse scroll-reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeLuxe },
  },
}

/** Simple fade. */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: easeLuxe } },
}

/** Stagger container — children animate in sequence. */
export const staggerContainer = (stagger = 0.12, delay = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
})

/** Child item used inside a stagger container. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: easeLuxe },
  },
}

/** Gentle scale for images / cards on reveal. */
export const revealScale: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.9, ease: easeLuxe },
  },
}

/** Shared viewport config for whileInView reveals. */
export const viewportOnce = { once: true, amount: 0.25 } as const
