import { motion } from 'framer-motion'
import { staggerContainer, staggerItem, viewportOnce } from '../../utils/motion'
import { cn } from '../../utils/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  className?: string
  dark?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  dark = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={staggerContainer(0.14)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <motion.p variants={staggerItem} className="eyebrow mb-4">
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={staggerItem}
        className={cn(
          'text-3xl leading-tight sm:text-4xl md:text-[2.75rem]',
          dark && 'text-ivory',
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={staggerItem}
          className={cn(
            'mt-5 text-base leading-relaxed md:text-lg',
            dark ? 'text-ivory/70' : 'text-graphite',
          )}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
