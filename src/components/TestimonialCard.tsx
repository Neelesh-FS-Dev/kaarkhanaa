import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import type { Testimonial } from '../types'
import { img } from '../utils/images'
import { staggerItem } from '../utils/motion'
import { cn } from '../utils/cn'
import { Stars } from './ui'

export function TestimonialCard({
  testimonial,
  className,
}: {
  testimonial: Testimonial
  className?: string
}) {
  return (
    <motion.figure
      variants={staggerItem}
      className={cn(
        'flex h-full flex-col justify-between rounded-2xl border border-beige/70 bg-ivory p-8 transition-shadow duration-500 hover:shadow-[0_24px_60px_-30px_rgba(28,25,23,0.25)] md:p-10',
        className,
      )}
    >
      <div>
        <Quote className="h-8 w-8 text-sand" strokeWidth={1} fill="currentColor" />
        <blockquote className="mt-6 font-serif text-lg leading-relaxed text-charcoal md:text-xl">
          “{testimonial.quote}”
        </blockquote>
      </div>

      <figcaption className="mt-8 flex items-center gap-4 border-t border-beige/70 pt-6">
        <img
          src={img(testimonial.avatar, 120)}
          alt={testimonial.author}
          loading="lazy"
          decoding="async"
          className="h-12 w-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <p className="font-medium text-ink">{testimonial.author}</p>
          <p className="text-sm text-graphite">
            {testimonial.role} · {testimonial.location}
          </p>
        </div>
        <Stars rating={testimonial.rating} className="text-bronze" />
      </figcaption>
    </motion.figure>
  )
}
