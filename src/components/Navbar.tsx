import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navLinks } from '../data/site'
import { useSupabase } from '../context/SupabaseContext'
import { cn } from '../utils/cn'
import { easeLuxe } from '../utils/motion'
import { Button } from './ui'

export function Navbar() {
  const { site } = useSupabase()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // On the home page the navbar sits over the dark hero until scrolled.
  const overHero = isHome && !scrolled
  const solid = scrolled || !isHome

  return (
    <>
      <m.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: easeLuxe }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxe',
          solid
            ? 'bg-ivory/85 py-4 shadow-[0_1px_0_rgba(28,25,23,0.06)] backdrop-blur-md'
            : 'bg-transparent py-6',
        )}
      >
        <nav className="container-x flex items-center justify-between">
          <Link
            to="/"
            className={cn(
              'font-serif text-xl tracking-tight transition-colors duration-500 sm:text-2xl',
              overHero ? 'text-ivory' : 'text-ink',
            )}
            aria-label="Kaarkhanaa — home"
          >
            Kaarkhanaa
            <span className="ml-1 align-super text-[0.55rem] tracking-[0.25em] text-bronze">
              STUDIO
            </span>
          </Link>

          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className="group relative text-sm font-medium tracking-wide"
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={cn(
                        'transition-colors duration-300',
                        overHero
                          ? isActive
                            ? 'text-ivory'
                            : 'text-ivory/85 group-hover:text-ivory'
                          : isActive
                            ? 'text-bronze'
                            : 'text-charcoal group-hover:text-bronze',
                      )}
                    >
                      {l.label}
                    </span>
                    <span
                      className={cn(
                        'absolute -bottom-1.5 left-0 h-px w-full origin-left transition-transform duration-500 ease-luxe',
                        overHero ? 'bg-ivory' : 'bg-bronze',
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                      )}
                    />
                  </>
                )}
              </NavLink>
            ))}
            <Button
              to="/contact"
              variant={overHero ? 'light' : 'solid'}
              className="px-6 py-3 text-xs"
            >
              Book Consultation
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={cn(
              'lg:hidden transition-colors',
              overHero ? 'text-ivory' : 'text-ink',
            )}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu strokeWidth={1.5} className="h-7 w-7" />
          </button>
        </nav>
      </m.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeLuxe }}
            className="fixed inset-0 z-60 flex flex-col bg-ink text-ivory lg:hidden"
          >
            <div className="container-x flex items-center justify-between py-6">
              <span className="font-serif text-xl">Kaarkhanaa</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="text-ivory"
              >
                <X strokeWidth={1.5} className="h-7 w-7" />
              </button>
            </div>

            <m.nav
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } }}
              className="container-x flex flex-1 flex-col justify-center gap-2"
            >
              {navLinks.map((l) => (
                <m.div
                  key={l.to}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { ease: easeLuxe, duration: 0.5 } },
                  }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'block py-3 font-serif text-4xl transition-colors sm:text-5xl',
                        isActive ? 'text-sand' : 'text-ivory hover:text-sand',
                      )
                    }
                  >
                    {l.label}
                  </NavLink>
                </m.div>
              ))}
            </m.nav>

            <div className="container-x border-t border-ivory/15 py-8">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-7 py-4 text-sm font-medium text-ink transition-colors hover:bg-cream"
              >
                Book a Consultation
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <p className="mt-6 text-sm text-ivory/60">
                {site.phone} · {site.email}
              </p>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
