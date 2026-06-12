import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '../components'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  PinterestIcon,
} from '../components/ui'
import { useSEO } from '../hooks'
import { site } from '../data'
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
} from '../utils/motion'

const socials = [
  { Icon: InstagramIcon, href: site.social.instagram, label: 'Instagram' },
  { Icon: LinkedinIcon, href: site.social.linkedin, label: 'LinkedIn' },
  { Icon: PinterestIcon, href: site.social.pinterest, label: 'Pinterest' },
  { Icon: FacebookIcon, href: site.social.facebook, label: 'Facebook' },
]

export default function Contact() {
  useSEO({
    title: 'Contact — Book a Consultation',
    description:
      'Get in touch with Kaarkhanaa to book an interior design consultation with Aditi Jain. Studio based in Gurgaon, serving Delhi NCR, Rajasthan & Maharashtra.',
    path: '/contact',
  })

  return (
    <>
      {/* Header */}
      <section className="bg-ivory pt-36 pb-12 md:pt-44 md:pb-16">
        <div className="container-x">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.p variants={staggerItem} className="eyebrow mb-5">
              Get in Touch
            </motion.p>
            <motion.h1
              variants={staggerItem}
              className="font-serif text-4xl leading-[1.1] sm:text-5xl md:text-6xl"
            >
              Let’s design something
              <br />
              <span className="italic text-bronze">worth coming home to</span>
            </motion.h1>
            <motion.p variants={staggerItem} className="mt-7 text-lg leading-relaxed text-graphite">
              Whether you’re planning a new home, reimagining an office, or simply
              exploring ideas, we’d love to hear from you. Fill in the form below or reach
              us directly.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Form + info */}
      <section className="bg-ivory pb-24 md:pb-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-7"
          >
            <h2 className="font-serif text-2xl text-ink">Request a consultation</h2>
            <p className="mt-2 text-graphite">
              Tell us a little about your project and we’ll be in touch within one business day.
            </p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </motion.div>

          {/* Info */}
          <motion.aside
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-5"
          >
            <motion.div variants={staggerItem} className="rounded-2xl border border-beige bg-cream/50 p-8">
              <h3 className="font-serif text-xl text-ink">Studio details</h3>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                  <span className="text-graphite">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.region}
                  </span>
                </li>
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-4 text-graphite transition hover:text-bronze">
                    <Phone className="h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${site.email}`} className="flex items-center gap-4 text-graphite transition hover:text-bronze">
                    <Mail className="h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                    {site.email}
                  </a>
                </li>
                <li className="flex items-center gap-4 text-graphite">
                  <Clock className="h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                  {site.hours}
                </li>
                <li>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 text-graphite transition hover:text-bronze"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
                    Chat with us on WhatsApp
                  </a>
                </li>
              </ul>

              <div className="mt-8 border-t border-beige pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ash">Follow the studio</p>
                <div className="mt-4 flex gap-3">
                  {socials.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 text-charcoal/70 transition-all duration-500 hover:border-bronze hover:text-bronze"
                    >
                      <Icon width={18} height={18} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div variants={staggerItem} className="mt-6 rounded-2xl bg-ink p-8 text-ivory">
              <p className="eyebrow text-sand">Serving</p>
              <p className="mt-3 font-serif text-xl">
                {site.regions.join(' · ')}
              </p>
              <p className="mt-3 text-sm text-ivory/65">
                Projects undertaken across these regions, coordinated from our Gurgaon studio.
              </p>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="bg-cream/50 pb-24 md:pb-32">
        <div className="container-x">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-beige md:aspect-[21/9]"
          >
            {/* Static map placeholder — drop in a Google Maps embed when ready */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(216,202,181,0.35), rgba(216,202,181,0.35)), url("https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&w=1600&q=70")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-ivory shadow-lg">
                <MapPin className="h-6 w-6" strokeWidth={1.5} />
              </span>
              <p className="mt-4 font-serif text-xl text-ink">Kaarkhanaa Studio</p>
              <p className="mt-1 text-sm text-charcoal">
                {site.address.line1}, {site.address.line2}
              </p>
              <a
                href="https://maps.google.com/?q=Golf+Course+Road+Gurgaon"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 rounded-full bg-ivory/90 px-5 py-2.5 text-sm font-medium text-ink backdrop-blur transition hover:bg-ivory"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
