import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Armchair,
  Building2,
  Hammer,
  Home,
  KeyRound,
  LayoutGrid,
  type LucideIcon,
} from 'lucide-react'
import type { Service } from '../types'
import { staggerItem } from '../utils/motion'
import { cn } from '../utils/cn'

const iconMap: Record<string, LucideIcon> = {
  Home,
  Building2,
  LayoutGrid,
  KeyRound,
  Hammer,
  Armchair,
}

export function ServiceCard({
  service,
  index,
  className,
}: {
  service: Service
  index?: number
  className?: string
}) {
  const Icon = iconMap[service.icon] ?? Home

  return (
    <motion.div
      variants={staggerItem}
      className={cn(
        'group relative flex h-full flex-col border-t border-charcoal/15 pt-8',
        className,
      )}
    >
      <div className="flex items-start justify-between">
        <Icon className="h-9 w-9 text-bronze" strokeWidth={1.25} />
        {typeof index === 'number' && (
          <span className="font-serif text-sm text-ash">
            {String(index + 1).padStart(2, '0')}
          </span>
        )}
      </div>

      <h3 className="mt-7 font-serif text-2xl text-ink">{service.title}</h3>
      <p className="mt-3 text-sm font-medium text-bronze">{service.tagline}</p>
      <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-graphite">
        {service.overview.length > 180
          ? `${service.overview.slice(0, 180).trimEnd()}…`
          : service.overview}
      </p>

      <Link
        to={`/services#${service.slug}`}
        className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal transition-colors duration-300 group-hover:text-bronze"
      >
        Explore service
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      </Link>
    </motion.div>
  )
}
