import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 1. Simple env loader to parse .env file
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
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('❌ Error: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be defined in your .env file.')
  process.exit(1)
}

// Create Supabase Admin client
const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
})

// Dynamic imports of static data
import { site } from '../src/data/site.js'
import { founder } from '../src/data/founder.js'
import { services } from '../src/data/services.js'
import { testimonials } from '../src/data/testimonials.js'
import { projects } from '../src/data/projects.js'

async function seed() {
  console.log('🚀 Starting Supabase Database Seed...')

  try {
    // -------------------------------------------------------------
    // Seed Site Settings
    // -------------------------------------------------------------
    console.log('Seeding site_settings...')
    const siteSettingsData = {
      id: 'main',
      name: site.name,
      founder: site.founder,
      tagline: site.tagline,
      description: site.description,
      url: site.url,
      email: site.email,
      phone: site.phone,
      phone_href: site.phoneHref,
      whatsapp: site.whatsapp,
      address_line1: site.address.line1,
      address_line2: site.address.line2,
      address_region: site.address.region,
      hours: site.hours,
      regions: site.regions,
      social_instagram: site.social.instagram,
      social_linkedin: site.social.linkedin,
      social_pinterest: site.social.pinterest,
      social_facebook: site.social.facebook,
      stats: site.stats,
    }

    const { error: siteError } = await supabase
      .from('site_settings')
      .upsert(siteSettingsData, { onConflict: 'id' })

    if (siteError) throw siteError
    console.log('✅ site_settings seeded successfully.')

    // -------------------------------------------------------------
    // Seed Founder Profile
    // -------------------------------------------------------------
    console.log('Seeding founder_profile...')
    const founderProfileData = {
      id: 'main',
      name: founder.name,
      role: founder.role,
      portrait: founder.portrait,
      signature_image: founder.signatureImage || null,
      bio: founder.bio,
      credentials: founder.credentials,
      philosophy: founder.philosophy,
      stats: founder.stats,
    }

    const { error: founderError } = await supabase
      .from('founder_profile')
      .upsert(founderProfileData, { onConflict: 'id' })

    if (founderError) throw founderError
    console.log('✅ founder_profile seeded successfully.')

    // -------------------------------------------------------------
    // Seed Services & Processes
    // -------------------------------------------------------------
    console.log('Seeding services and service_processes...')
    
    // Clear existing processes first
    await supabase.from('service_processes').delete().neq('id', '00000000-0000-0000-0000-000000000000')

    for (let i = 0; i < services.length; i++) {
      const s = services[i]
      const serviceData = {
        id: s.id,
        slug: s.slug,
        title: s.title,
        tagline: s.tagline,
        icon: s.icon,
        overview: s.overview,
        timeline: s.timeline,
        image: s.image,
        deliverables: s.deliverables,
        sort_order: i,
      }

      const { error: serviceErr } = await supabase
        .from('services')
        .upsert(serviceData, { onConflict: 'id' })

      if (serviceErr) throw serviceErr

      // Seed processes
      if (s.process && s.process.length > 0) {
        const processesToInsert = s.process.map((p, idx) => ({
          service_id: s.id,
          title: p.title,
          description: p.description,
          sort_order: idx,
        }))

        const { error: procErr } = await supabase
          .from('service_processes')
          .insert(processesToInsert)

        if (procErr) throw procErr
      }
    }
    console.log('✅ services and processes seeded successfully.')

    // -------------------------------------------------------------
    // Seed Testimonials
    // -------------------------------------------------------------
    console.log('Seeding testimonials...')
    const testimonialsToInsert = testimonials.map((t, idx) => ({
      id: t.id,
      quote: t.quote,
      author: t.author,
      role: t.role,
      location: t.location,
      rating: t.rating,
      avatar: t.avatar,
      sort_order: idx,
    }))

    const { error: testError } = await supabase
      .from('testimonials')
      .upsert(testimonialsToInsert, { onConflict: 'id' })

    if (testError) throw testError
    console.log('✅ testimonials seeded successfully.')

    // -------------------------------------------------------------
    // Seed Projects, Gallery & Before/After
    // -------------------------------------------------------------
    console.log('Seeding projects, galleries, and before_after mappings...')

    // Clear existing secondary tables
    await supabase.from('project_gallery_images').delete().neq('id', '00000000-0000-0000-0000-000000000000')
    await supabase.from('project_before_after').delete().neq('id', '00000000-0000-0000-0000-000000000000')

    for (let i = 0; i < projects.length; i++) {
      const p = projects[i]
      const projectData = {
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
        cover_image: p.coverImage,
        featured: p.featured,
        testimonial_quote: p.testimonial?.quote || null,
        testimonial_author: p.testimonial?.author || null,
        testimonial_relation: p.testimonial?.relation || null,
        sort_order: i,
      }

      const { error: projErr } = await supabase
        .from('projects')
        .upsert(projectData, { onConflict: 'id' })

      if (projErr) throw projErr

      // Seed gallery images
      if (p.galleryImages && p.galleryImages.length > 0) {
        const galleryToInsert = p.galleryImages.map((img, idx) => ({
          project_id: p.id,
          src: img.src,
          alt: img.alt,
          caption: img.caption || null,
          sort_order: idx,
        }))

        const { error: gallErr } = await supabase
          .from('project_gallery_images')
          .insert(galleryToInsert)

        if (gallErr) throw gallErr
      }

      // Seed before-after comparisons
      if (p.beforeAfter && p.beforeAfter.length > 0) {
        const baToInsert = p.beforeAfter.map((ba, idx) => ({
          project_id: p.id,
          before_src: ba.before,
          after_src: ba.after,
          label: ba.label,
          sort_order: idx,
        }))

        const { error: baErr } = await supabase
          .from('project_before_after')
          .insert(baToInsert)

        if (baErr) throw baErr
      }
    }
    console.log('✅ projects, galleries, and before_after seeded successfully.')

    console.log('\n✨ Database seeding completed successfully! ✨')
  } catch (err) {
    console.error('❌ Seeding failed with error:', err)
    process.exit(1)
  }
}

seed()
