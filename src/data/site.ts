/** Global brand & contact configuration used across the site. */
export const site = {
  name: 'Kaarkhanaa',
  founder: 'Aditi Jain',
  tagline: 'Thoughtfully Designed Homes & Offices',
  description:
    'Kaarkhanaa by Aditi Jain is a premium interior design studio crafting thoughtful residential and commercial spaces across India.',
  url: 'https://kaarkhanaa.com',
  email: 'studio@kaarkhanaa.com',
  phone: '+91 98100 45678',
  phoneHref: 'tel:+919810045678',
  whatsapp: 'https://wa.me/919810045678',
  address: {
    line1: 'Studio 04, Golf Course Road',
    line2: 'Sector 54, Gurgaon',
    region: 'Haryana 122002, India',
  },
  hours: 'Mon — Sat · 10:00 to 19:00',
  regions: ['Delhi NCR', 'Rajasthan', 'Maharashtra'],
  social: {
    instagram: 'https://www.instagram.com/kaarkhanaa',
    linkedin: 'https://www.linkedin.com/company/kaarkhanaa',
    pinterest: 'https://www.pinterest.com/kaarkhanaa',
    facebook: 'https://www.facebook.com/kaarkhanaa',
  },
  stats: [
    { value: '150+', label: 'Projects Completed', sublabel: 'Since 2014' },
    { value: '3', label: 'States Served', sublabel: 'Delhi NCR · Rajasthan · Maharashtra' },
    { value: '60+', label: 'Happy Clients', sublabel: 'Homes & Offices' },
    { value: '11', label: 'Years of Craft', sublabel: 'Founder-led studio' },
  ],
} as const

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
] as const
