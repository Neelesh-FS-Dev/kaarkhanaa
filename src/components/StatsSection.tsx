import { motion } from 'framer-motion'
import { site } from '../data/site'
import { staggerContainer, staggerItem, viewportOnce } from '../utils/motion'
import { cn } from '../utils/cn'

export function StatsSection({
  dark = false,
  className,
}: {
  dark?: boolean
  className?: string
}) {
  return (
    <motion.div
      variants={staggerContainer(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'grid grid-cols-2 gap-y-12 gap-x-6 md:grid-cols-4',
        className,
      )}
    >
      {site.stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={staggerItem}
          className="text-center md:text-left"
        >
          <p
            className={cn(
              'font-serif text-4xl tracking-tight md:text-5xl lg:text-6xl',
              dark ? 'text-ivory' : 'text-ink',
            )}
          >
            {stat.value}
          </p>
          <p
            className={cn(
              'mt-3 text-sm font-medium uppercase tracking-[0.14em]',
              dark ? 'text-sand' : 'text-bronze',
            )}
          >
            {stat.label}
          </p>
          {stat.sublabel && (
            <p
              className={cn(
                'mt-1.5 text-xs',
                dark ? 'text-ivory/50' : 'text-ash',
              )}
            >
              {stat.sublabel}
            </p>
          )}
        </motion.div>
      ))}
    </motion.div>
  )
}
