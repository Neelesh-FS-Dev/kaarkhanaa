import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { site as localSite } from '../data/site'
import { founder as localFounder } from '../data/founder'
import { services as localServices } from '../data/services'
import { testimonials as localTestimonials } from '../data/testimonials'
import { projects as localProjects } from '../data/projects'
import type { Project, Service, Testimonial, Founder } from '../types'

interface SupabaseContextType {
  site: typeof localSite
  founder: Founder
  services: Service[]
  testimonials: Testimonial[]
  projects: Project[]
  loading: boolean
  error: Error | null
  submitInquiry: (data: {
    name: string
    email: string
    phone: string
    location?: string
    service?: string
    budget?: string
    message: string
  }) => Promise<boolean>
  getProjectBySlug: (slug: string) => Project | undefined
  getFeaturedProjects: (limit?: number) => Project[]
  getRelatedProjects: (current: Project, limit?: number) => Project[]
}

const SupabaseContext = createContext<SupabaseContextType | undefined>(undefined)

export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [site, setSite] = useState<typeof localSite>(localSite)
  const [founder, setFounder] = useState<Founder>(localFounder)
  const [services, setServices] = useState<Service[]>(localServices)
  const [testimonials, setTestimonials] = useState<Testimonial[]>(localTestimonials)
  const [projects, setProjects] = useState<Project[]>(localProjects)
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    // Check if Supabase client is configured with credentials
    const isConfigured = 
      import.meta.env.VITE_SUPABASE_URL && 
      import.meta.env.VITE_SUPABASE_ANON_KEY

    if (!isConfigured) {
      console.log('ℹ️ Supabase credentials not found. Falling back to local static files.')
      setLoading(false)
      return
    }

    async function loadAllData() {
      try {
        // Query everything in parallel
        const [
          siteRes,
          founderRes,
          servicesRes,
          testimonialsRes,
          projectsRes
        ] = await Promise.all([
          supabase.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
          supabase.from('founder_profile').select('*').eq('id', 'main').maybeSingle(),
          supabase.from('services').select('*, service_processes(*)').order('sort_order', { ascending: true }),
          supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
          supabase.from('projects').select('*, project_gallery_images(*), project_before_after(*)').order('sort_order', { ascending: true })
        ])

        // Parse site settings
        if (siteRes.data) {
          const s = siteRes.data
          setSite({
            name: s.name,
            founder: s.founder,
            tagline: s.tagline,
            description: s.description,
            url: s.url,
            email: s.email,
            phone: s.phone,
            phoneHref: s.phone_href,
            whatsapp: s.whatsapp,
            address: {
              line1: s.address_line1,
              line2: s.address_line2,
              region: s.address_region,
            },
            hours: s.hours,
            regions: s.regions,
            social: {
              instagram: s.social_instagram,
              linkedin: s.social_linkedin,
              pinterest: s.social_pinterest,
              facebook: s.social_facebook,
            },
            stats: s.stats,
          })
        }

        // Parse founder profile
        if (founderRes.data) {
          const f = founderRes.data
          setFounder({
            name: f.name,
            role: f.role,
            portrait: f.portrait,
            signatureImage: f.signature_image || undefined,
            bio: f.bio,
            credentials: f.credentials,
            philosophy: f.philosophy,
            stats: f.stats,
          })
        }

        // Parse services list
        if (servicesRes.data && servicesRes.data.length > 0) {
          const parsedServices: Service[] = servicesRes.data.map((s: any) => {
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
          setServices(parsedServices)
        }

        // Parse testimonials list
        if (testimonialsRes.data && testimonialsRes.data.length > 0) {
          const parsedTestimonials: Testimonial[] = testimonialsRes.data.map((t: any) => ({
            id: t.id,
            quote: t.quote,
            author: t.author,
            role: t.role,
            location: t.location,
            rating: t.rating,
            avatar: t.avatar,
          }))
          setTestimonials(parsedTestimonials)
        }

        // Parse projects list
        if (projectsRes.data && projectsRes.data.length > 0) {
          const parsedProjects: Project[] = projectsRes.data.map((p: any) => {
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
              summary: p.summary,
              description: p.description,
              client: p.client,
              goals: p.goals,
              challenge: p.challenge,
              solution: p.solution,
              materials: p.materials,
              coverImage: p.cover_image,
              galleryImages,
              beforeAfter: beforeAfter.length > 0 ? beforeAfter : undefined,
              testimonial,
              featured: p.featured,
            }
          })
          setProjects(parsedProjects)
        }

      } catch (err) {
        console.error('❌ Error loading data from Supabase:', err)
        setError(err instanceof Error ? err : new Error(String(err)))
      } finally {
        setLoading(false)
      }
    }

    loadAllData()
  }, [])

  const submitInquiry = async (data: {
    name: string
    email: string
    phone: string
    location?: string
    service?: string
    budget?: string
    message: string
  }) => {
    const isConfigured = 
      import.meta.env.VITE_SUPABASE_URL && 
      import.meta.env.VITE_SUPABASE_ANON_KEY

    if (!isConfigured) {
      console.log('ℹ️ Supabase is not configured. Simulating successful form submission:', data)
      return new Promise<boolean>((resolve) => setTimeout(() => resolve(true), 1000))
    }

    try {
      const { error } = await supabase.from('contact_submissions').insert([data])
      if (error) throw error
      console.log('✅ Inquiry submitted successfully to Supabase!')
      return true
    } catch (err) {
      console.error('❌ Error inserting inquiry into Supabase:', err)
      return false
    }
  }

  // Helper functions inside the provider context
  const getProjectBySlug = (slug: string) => {
    return projects.find((p) => p.slug === slug)
  }

  const getFeaturedProjects = (limit = 6) => {
    return projects.filter((p) => p.featured).slice(0, limit)
  }

  const getRelatedProjects = (current: Project, limit = 3) => {
    const sameCategory = projects.filter(
      (p) => p.id !== current.id && p.category === current.category,
    )
    const others = projects.filter(
      (p) => p.id !== current.id && p.category !== current.category,
    )
    return [...sameCategory, ...others].slice(0, limit)
  }

  return (
    <SupabaseContext.Provider
      value={{
        site,
        founder,
        services,
        testimonials,
        projects,
        loading,
        error,
        submitInquiry,
        getProjectBySlug,
        getFeaturedProjects,
        getRelatedProjects,
      }}
    >
      {children}
    </SupabaseContext.Provider>
  )
}

export function useSupabase() {
  const context = useContext(SupabaseContext)
  if (!context) {
    throw new Error('useSupabase must be used within a SupabaseProvider')
  }
  return context
}
