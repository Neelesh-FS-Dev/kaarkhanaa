import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Simple env loader
const loadEnv = () => {
  const envPath = path.resolve(process.cwd(), '.env')
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8')
    envContent.split('\n').forEach((line) => {
      const match = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/)
      if (match) {
        const key = match[1]
        let value = match[2] || ''
        if (value.startsWith('"') && value.endsWith('"')) value = value.slice(1, -1)
        if (value.startsWith("'") && value.endsWith("'")) value = value.slice(1, -1)
        if (!process.env[key]) {
          process.env[key] = value
        }
      }
    })
  }
}

loadEnv()

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.log('⚠️ Warning: SUPABASE_URL and VITE_SUPABASE_ANON_KEY are not defined in your .env file. Skipping database sync and building with local static fallback files.')
  process.exit(0)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function fetchAndSync() {
  console.log('📡 Fetching data from Supabase to update local static files...')

  try {
    // 1. Fetch Site Settings
    console.log('Fetching site settings...')
    const { data: siteData, error: siteErr } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 'main')
      .single()

    if (siteErr) {
      console.warn('⚠️ Warning: site_settings table fetch error or empty:', siteErr.message)
    } else if (siteData) {
      const siteConfigContent = `/** Global brand & contact configuration used across the site. Generated from Supabase. */
export const site = {
  name: ${JSON.stringify(siteData.name, null, 2)},
  founder: ${JSON.stringify(siteData.founder, null, 2)},
  tagline: ${JSON.stringify(siteData.tagline, null, 2)},
  description: ${JSON.stringify(siteData.description, null, 2)},
  url: ${JSON.stringify(siteData.url, null, 2)},
  email: ${JSON.stringify(siteData.email, null, 2)},
  phone: ${JSON.stringify(siteData.phone, null, 2)},
  phoneHref: ${JSON.stringify(siteData.phone_href, null, 2)},
  whatsapp: ${JSON.stringify(siteData.whatsapp, null, 2)},
  address: {
    line1: ${JSON.stringify(siteData.address_line1, null, 2)},
    line2: ${JSON.stringify(siteData.address_line2, null, 2)},
    region: ${JSON.stringify(siteData.address_region, null, 2)},
  },
  hours: ${JSON.stringify(siteData.hours, null, 2)},
  regions: ${JSON.stringify(siteData.regions, null, 2)},
  social: {
    instagram: ${JSON.stringify(siteData.social_instagram, null, 2)},
    linkedin: ${JSON.stringify(siteData.social_linkedin, null, 2)},
    pinterest: ${JSON.stringify(siteData.social_pinterest, null, 2)},
    facebook: ${JSON.stringify(siteData.social_facebook, null, 2)},
  },
  stats: ${JSON.stringify(siteData.stats, null, 2)},
} as const

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
] as const
`
      fs.writeFileSync(path.resolve(process.cwd(), 'src/data/site.ts'), siteConfigContent)
      console.log('✅ Local src/data/site.ts synced.')
    }

    // 2. Fetch Founder Profile
    console.log('Fetching founder profile...')
    const { data: founderData, error: founderErr } = await supabase
      .from('founder_profile')
      .select('*')
      .eq('id', 'main')
      .single()

    if (founderErr) {
      console.warn('⚠️ Warning: founder_profile table fetch error or empty:', founderErr.message)
    } else if (founderData) {
      const founderContent = `import type { Founder } from '../types'

export const founder: Founder = {
  name: ${JSON.stringify(founderData.name, null, 2)},
  role: ${JSON.stringify(founderData.role, null, 2)},
  portrait: ${JSON.stringify(founderData.portrait, null, 2)},
  signatureImage: ${JSON.stringify(founderData.signature_image, null, 2)},
  bio: ${JSON.stringify(founderData.bio, null, 2)},
  credentials: ${JSON.stringify(founderData.credentials, null, 2)},
  philosophy: ${JSON.stringify(founderData.philosophy, null, 2)},
  stats: ${JSON.stringify(founderData.stats, null, 2)},
}
`
      fs.writeFileSync(path.resolve(process.cwd(), 'src/data/founder.ts'), founderContent)
      console.log('✅ Local src/data/founder.ts synced.')
    }

    // 3. Fetch Services
    console.log('Fetching services and processes...')
    const { data: servicesList, error: servicesErr } = await supabase
      .from('services')
      .select(`
        *,
        service_processes (
          title,
          description,
          sort_order
        )
      `)
      .order('sort_order', { ascending: true })

    if (servicesErr) {
      console.warn('⚠️ Warning: services table fetch error:', servicesErr.message)
    } else if (servicesList) {
      const parsedServices = servicesList.map((s: any) => {
        const sortedProcess = (s.service_processes || [])
          .sort((a: any, b: any) => a.sort_order - b.sort_order)
          .map((p: any) => ({
            title: p.title,
            description: p.description,
          }))

        return {
          id: s.id,
          slug: s.slug,
          title: s.title,
          tagline: s.tagline,
          icon: s.icon,
          overview: s.overview,
          process: sortedProcess,
          deliverables: s.deliverables,
          timeline: s.timeline,
          image: s.image,
        }
      })

      const servicesContent = `import type { Service } from '../types'

export const services: Service[] = ${JSON.stringify(parsedServices, null, 2)}
`
      fs.writeFileSync(path.resolve(process.cwd(), 'src/data/services.ts'), servicesContent)
      console.log('✅ Local src/data/services.ts synced.')
    }

    // 4. Fetch Testimonials
    console.log('Fetching testimonials...')
    const { data: testimonialsList, error: testErr } = await supabase
      .from('testimonials')
      .select('*')
      .order('sort_order', { ascending: true })

    if (testErr) {
      console.warn('⚠️ Warning: testimonials table fetch error:', testErr.message)
    } else if (testimonialsList) {
      const parsedTestimonials = testimonialsList.map((t: any) => ({
        id: t.id,
        quote: t.quote,
        author: t.author,
        role: t.role,
        location: t.location,
        rating: t.rating,
        avatar: t.avatar,
      }))

      const testimonialsContent = `import type { Testimonial } from '../types'

export const testimonials: Testimonial[] = ${JSON.stringify(parsedTestimonials, null, 2)}
`
      fs.writeFileSync(path.resolve(process.cwd(), 'src/data/testimonials.ts'), testimonialsContent)
      console.log('✅ Local src/data/testimonials.ts synced.')
    }

    // 5. Fetch Projects
    console.log('Fetching projects, gallery images and before/after comparisons...')
    const { data: projectsList, error: projErr } = await supabase
      .from('projects')
      .select(`
        *,
        project_gallery_images (
          src,
          alt,
          caption,
          sort_order
        ),
        project_before_after (
          before_src,
          after_src,
          label,
          sort_order
        )
      `)
      .order('sort_order', { ascending: true })

    if (projErr) {
      console.warn('⚠️ Warning: projects table fetch error:', projErr.message)
    } else if (projectsList) {
      const parsedProjects = projectsList.map((p: any) => {
        const galleryImages = (p.project_gallery_images || [])
          .sort((a: any, b: any) => a.sort_order - b.sort_order)
          .map((img: any) => ({
            src: img.src,
            alt: img.alt,
            caption: img.caption || undefined,
          }))

        const beforeAfter = (p.project_before_after || [])
          .sort((a: any, b: any) => a.sort_order - b.sort_order)
          .map((ba: any) => ({
            before: ba.before_src,
            after: ba.after_src,
            label: ba.label,
          }))

        const testimonial = p.testimonial_quote
          ? {
              quote: p.testimonial_quote,
              author: p.testimonial_author || '',
              relation: p.testimonial_relation || '',
            }
          : undefined

        return {
          id: p.id,
          title: p.title,
          slug: p.slug,
          category: p.category,
          location: p.location,
          area: p.area,
          year: p.year,
          featured: p.featured,
          client: p.client,
          summary: p.summary,
          description: p.description,
          goals: p.goals,
          challenge: p.challenge,
          solution: p.solution,
          materials: p.materials,
          coverImage: p.cover_image,
          galleryImages,
          beforeAfter: beforeAfter.length > 0 ? beforeAfter : undefined,
          testimonial,
        }
      })

      const projectsContent = `import type { Project } from '../types'

export const projects: Project[] = ${JSON.stringify(parsedProjects, null, 2)}

export const projectCategories = [
  'All',
  'Residential',
  'Commercial',
  'Luxury Villas',
  'Apartments',
  'Office Spaces',
] as const

export type ProjectFilter = (typeof projectCategories)[number]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(limit = 6): Project[] {
  return projects.filter((p) => p.featured).slice(0, limit)
}

export function getRelatedProjects(current: Project, limit = 3): Project[] {
  const sameCategory = projects.filter(
    (p) => p.id !== current.id && p.category === current.category,
  )
  const others = projects.filter(
    (p) => p.id !== current.id && p.category !== current.category,
  )
  return [...sameCategory, ...others].slice(0, limit)
}
`
      fs.writeFileSync(path.resolve(process.cwd(), 'src/data/projects.ts'), projectsContent)
      console.log('✅ Local src/data/projects.ts synced.')
    }

    console.log('\n✨ Database fetch & local sync complete! ✨')
  } catch (err) {
    console.error('❌ Fetch failed with error:', err)
    process.exit(1)
  }
}

fetchAndSync()
