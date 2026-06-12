import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { cn } from '../../utils/cn'

type Variant = 'solid' | 'outline' | 'ghost' | 'light'

const base =
  'group inline-flex items-center justify-center gap-2 font-sans text-sm font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] px-7 py-3.5 rounded-full disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-ivory hover:bg-charcoal',
  outline: 'border border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory',
  ghost: 'text-charcoal hover:text-bronze px-0 py-0',
  light: 'bg-ivory/90 text-ink hover:bg-ivory backdrop-blur',
}

interface CommonProps {
  children: ReactNode
  variant?: Variant
  className?: string
  withArrow?: boolean
}

interface ButtonAsLink extends CommonProps {
  to: string
  href?: never
  onClick?: never
  type?: never
}
interface ButtonAsAnchor extends CommonProps {
  href: string
  to?: never
  onClick?: never
  type?: never
}
interface ButtonAsButton extends CommonProps {
  to?: never
  href?: never
  onClick?: () => void
  type?: 'button' | 'submit'
}

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton

export function Button({
  children,
  variant = 'solid',
  className,
  withArrow = false,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], className)
  const inner = (
    <>
      {children}
      {withArrow && (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  )

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} className={classes}>
        {inner}
      </Link>
    )
  }
  if ('href' in rest && rest.href) {
    return (
      <a href={rest.href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    )
  }
  const { onClick, type = 'button' } = rest as ButtonAsButton
  return (
    <button type={type} onClick={onClick} className={classes}>
      {inner}
    </button>
  )
}
