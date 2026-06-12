/**
 * Shared domain types for the Kaarkhanaa portfolio.
 */

export type ProjectCategory =
  | 'Residential'
  | 'Commercial'
  | 'Luxury Villas'
  | 'Apartments'
  | 'Office Spaces'

export interface GalleryImage {
  /** Unsplash photo id (without query string) */
  src: string
  alt: string
  /** Optional caption shown in lightbox / detail gallery */
  caption?: string
}

export interface ProjectTestimonial {
  quote: string
  author: string
  relation: string
}

export interface BeforeAfter {
  before: string
  after: string
  label: string
}

export interface Project {
  id: string
  title: string
  slug: string
  category: ProjectCategory
  location: string
  /** Built-up area, e.g. "3,200 sq.ft." */
  area: string
  year: number
  /** Short one-line summary used on cards */
  summary: string
  /** Full descriptive paragraph */
  description: string
  client: string
  goals: string[]
  challenge: string
  solution: string
  materials: string[]
  coverImage: string
  galleryImages: GalleryImage[]
  beforeAfter?: BeforeAfter[]
  testimonial?: ProjectTestimonial
  featured: boolean
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  location: string
  rating: number
  avatar: string
}

export interface ServiceProcessStep {
  title: string
  description: string
}

export interface Service {
  id: string
  slug: string
  title: string
  tagline: string
  icon: string
  overview: string
  process: ServiceProcessStep[]
  deliverables: string[]
  timeline: string
  image: string
}

export interface Founder {
  name: string
  role: string
  bio: string[]
  portrait: string
  signatureImage?: string
  credentials: string[]
  philosophy: {
    title: string
    body: string
  }[]
  stats: { value: string; label: string }[]
}

export interface Stat {
  value: string
  label: string
  sublabel?: string
}
