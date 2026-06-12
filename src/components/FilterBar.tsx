import { m } from 'framer-motion'
import { projectCategories, type ProjectFilter } from '../data/projects'
import { cn } from '../utils/cn'

export function FilterBar({
  active,
  onChange,
  counts,
}: {
  active: ProjectFilter
  onChange: (value: ProjectFilter) => void
  counts: Record<string, number>
}) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {projectCategories.map((category) => {
        const isActive = active === category
        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(category)}
            className={cn(
              'relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300',
              isActive ? 'text-ivory' : 'text-charcoal hover:text-bronze',
            )}
          >
            {isActive && (
              <m.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10">
              {category}
              <span className={cn('ml-1.5 text-xs', isActive ? 'text-ivory/60' : 'text-ash')}>
                {counts[category] ?? 0}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
