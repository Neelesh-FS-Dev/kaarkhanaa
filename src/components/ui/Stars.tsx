import { Star } from 'lucide-react'
import { cn } from '../../utils/cn'

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <div className={cn('flex items-center gap-1', className)} aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="h-3.5 w-3.5"
          strokeWidth={1.5}
          fill={i < rating ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  )
}
