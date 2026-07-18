import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { useSupabase } from '../context/SupabaseContext'
import { navLinks } from '../data/site'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  PinterestIcon,
} from './ui'

export function Footer() {
  const { site, services } = useSupabase()
  const year = 2026

  const socials = [
    { Icon: InstagramIcon, href: site.social.instagram, label: 'Instagram' },
    { Icon: LinkedinIcon, href: site.social.linkedin, label: 'LinkedIn' },
    { Icon: PinterestIcon, href: site.social.pinterest, label: 'Pinterest' },
    { Icon: FacebookIcon, href: site.social.facebook, label: 'Facebook' },
  ]

  return (
    <footer className="bg-ink text-ivory">
      <div className="container-x py-20 md:py-24">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-12 lg:gap-14">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-5">
            <Link to="/" className="font-serif text-3xl tracking-tight text-ivory">
              Kaarkhanaa
            </Link>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ivory/65">
              A founder-led interior design studio crafting thoughtful homes and
              offices. {site.tagline}.
            </p>
            <div className="mt-8 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-all duration-500 ease-luxe hover:border-ivory/40 hover:text-ivory"
                >
                  <Icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-ivory/45">
              Explore
            </h3>
            <ul className="mt-6 space-y-3.5">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-ivory/45">
              Services
            </h3>
            <ul className="mt-6 space-y-3.5">
              {services.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/services#${s.slug}`}
                    className="text-sm text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-ivory/45">
              Studio
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-ivory/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.region}
                </span>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 hover:text-ivory">
                  <Phone className="h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-ivory">
                  <Mail className="h-4 w-4 shrink-0 text-bronze" strokeWidth={1.5} />
                  {site.email}
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-sand transition-colors hover:text-ivory"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/12 pt-8 text-xs text-ivory/45 sm:flex-row sm:items-center">
          <p>© {year} {site.name} by {site.founder}. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Serving {site.regions.join(' · ')}
          </p>
        </div>
      </div>
    </footer>
  )
}
