import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useSupabase } from '../context/SupabaseContext'
import { m, AnimatePresence } from 'framer-motion'
import { upload } from '@vercel/blob/client'
import {
  Briefcase,
  Building,
  LogOut,
  Mail,
  Plus,
  Settings,
  Trash2,
  Upload,
} from 'lucide-react'
import { easeLuxe } from '../utils/motion'
import { useSEO } from '../hooks'

interface Inquiry {
  id: string
  name: string
  email: string
  phone: string
  location?: string
  service?: string
  budget?: string
  message: string
  status: string
  created_at: string
}

export default function Admin() {
  useSEO({
    title: 'Admin Dashboard',
    noindex: true,
  })

  // Auth States
  const [session, setSession] = useState<any>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authLoading, setAuthLoading] = useState(true)
  const [authError, setAuthError] = useState<string | null>(null)

  // Dashboard States
  const [activeTab, setActiveTab] = useState<'enquiries' | 'projects' | 'services' | 'settings'>('enquiries')
  const { projects, services, site, founder } = useSupabase()

  // Enquiries State (with pagination)
  const [enquiries, setEnquiries] = useState<Inquiry[]>([])
  const [inquiriesLoading, setInquiriesLoading] = useState(false)
  const [inquiriesPage, setInquiriesPage] = useState(1)
  const [totalInquiries, setTotalInquiries] = useState(0)
  const INQUIRIES_PER_PAGE = 5

  // Editing state variables
  const [editingProject, setEditingProject] = useState<any>(null)
  const [editingService, setEditingService] = useState<any>(null)
  const [isAddingProject, setIsAddingProject] = useState(false)

  // Form submission indicators
  const [actionLoading, setActionLoading] = useState(false)

  // Settings State variables
  const [siteForm, setSiteForm] = useState<any>(null)
  const [founderForm, setFounderForm] = useState<any>(null)

  useEffect(() => {
    // 1. Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setAuthLoading(false)
    })

    // 2. Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session) {
      fetchEnquiries(1)
    }
  }, [session])

  useEffect(() => {
    if (site) {
      setSiteForm({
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
        regions: site.regions.join(', '),
      })
    }
    if (founder) {
      setFounderForm({
        name: founder.name,
        role: founder.role,
        portrait: founder.portrait,
        signature_image: founder.signatureImage || '',
        bio: founder.bio.join('\n\n'),
        credentials: founder.credentials.join('\n'),
      })
    }
  }, [site, founder])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthLoading(true)
    setAuthError(null)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setAuthError(error.message)
    }
    setAuthLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setSession(null)
  }

  // Enquiries functions
  const fetchEnquiries = async (page = 1) => {
    setInquiriesLoading(true)
    try {
      const from = (page - 1) * INQUIRIES_PER_PAGE
      const to = from + INQUIRIES_PER_PAGE - 1

      const { data, error, count } = await supabase
        .from('contact_submissions')
        .select('*', { count: 'exact' })
        .order('created_at', { ascending: false })
        .range(from, to)

      if (error) throw error
      setEnquiries(data || [])
      setTotalInquiries(count || 0)
      setInquiriesPage(page)
    } catch (err) {
      console.error('Error fetching enquiries:', err)
    } finally {
      setInquiriesLoading(false)
    }
  }

  const toggleInquiryStatus = async (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'unread' ? 'read' : 'unread'
    try {
      const { error } = await supabase
        .from('contact_submissions')
        .update({ status: nextStatus })
        .eq('id', id)

      if (error) throw error
      setEnquiries(enquiries.map((enq) => (enq.id === id ? { ...enq, status: nextStatus } : enq)))
    } catch (err) {
      console.error('Error updating status:', err)
    }
  }

  const deleteInquiry = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry?')) return
    try {
      const { error } = await supabase.from('contact_submissions').delete().eq('id', id)
      if (error) throw error
      setEnquiries(enquiries.filter((enq) => enq.id !== id))
    } catch (err) {
      console.error('Error deleting enquiry:', err)
    }
  }

  // Upload utility (uses Vercel Blob)
  const handleImageUpload = async (file: File): Promise<string | null> => {
    try {
      const blob = await upload(file.name, file, {
        access: 'public',
        handleUploadUrl: '/api/upload',
      })
      return blob.url
    } catch (err) {
      console.error('Vercel Blob upload failed:', err)
      alert('Failed to upload image to Vercel. Make sure BLOB_READ_WRITE_TOKEN is defined in your Vercel project settings.')
      return null
    }
  }

  // Project management
  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      const isNew = isAddingProject
      const p = editingProject

      const formattedProject = {
        id: p.id,
        title: p.title,
        slug: p.slug,
        category: p.category,
        location: p.location,
        area: p.area,
        year: parseInt(p.year) || 2026,
        summary: p.summary,
        description: p.description,
        client: p.client,
        goals: typeof p.goals === 'string' ? p.goals.split('\n').filter(Boolean) : p.goals,
        challenge: p.challenge,
        solution: p.solution,
        materials: typeof p.materials === 'string' ? p.materials.split(',').map((x: string) => x.trim()).filter(Boolean) : p.materials,
        cover_image: p.coverImage,
        featured: !!p.featured,
        testimonial_quote: p.testimonial?.quote || null,
        testimonial_author: p.testimonial?.author || null,
        testimonial_relation: p.testimonial?.relation || null,
      }

      // 1. Upsert project
      const { error } = await supabase
        .from('projects')
        .upsert(formattedProject, { onConflict: 'id' })

      if (error) throw error

      // 2. Clear and rewrite gallery images
      if (!isNew) {
        await supabase.from('project_gallery_images').delete().eq('project_id', p.id)
      }
      if (p.galleryImages && p.galleryImages.length > 0) {
        const galleryToInsert = p.galleryImages.map((img: any, idx: number) => ({
          project_id: p.id,
          src: img.src,
          alt: img.alt || p.title,
          caption: img.caption || null,
          sort_order: idx,
        }))
        const { error: gallErr } = await supabase.from('project_gallery_images').insert(galleryToInsert)
        if (gallErr) throw gallErr
      }

      // 3. Clear and rewrite before/after comparisons
      if (!isNew) {
        await supabase.from('project_before_after').delete().eq('project_id', p.id)
      }
      if (p.beforeAfter && p.beforeAfter.length > 0) {
        const baToInsert = p.beforeAfter.map((ba: any, idx: number) => ({
          project_id: p.id,
          before_src: ba.before,
          after_src: ba.after,
          label: ba.label || 'Living Room',
          sort_order: idx,
        }))
        const { error: baErr } = await supabase.from('project_before_after').insert(baToInsert)
        if (baErr) throw baErr
      }

      alert('Project saved successfully! Run "npm run db:fetch" locally if you wish to sync metadata to your offline sitemap/build cache.')
      setEditingProject(null)
      setIsAddingProject(false)
    } catch (err: any) {
      console.error('Error saving project:', err)
      alert(`Error saving project: ${err.message}`)
    } finally {
      setActionLoading(false)
    }
  }

  const deleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project? This will also remove all associated gallery images.')) return
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id)
      if (error) throw error
      alert('Project deleted successfully!')
    } catch (err) {
      console.error('Error deleting project:', err)
    }
  }

  // Service management
  const saveService = async (e: React.FormEvent) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      const s = editingService
      
      const serviceData = {
        id: s.id,
        slug: s.slug,
        title: s.title,
        tagline: s.tagline,
        icon: s.icon,
        overview: s.overview,
        timeline: s.timeline,
        image: s.image,
        deliverables: typeof s.deliverables === 'string' ? s.deliverables.split('\n').filter(Boolean) : s.deliverables,
      }

      const { error } = await supabase
        .from('services')
        .upsert(serviceData, { onConflict: 'id' })

      if (error) throw error

      // Update process steps
      await supabase.from('service_processes').delete().eq('service_id', s.id)
      if (s.process && s.process.length > 0) {
        const processesToInsert = s.process.map((p: any, idx: number) => ({
          service_id: s.id,
          title: p.title,
          description: p.description,
          sort_order: idx,
        }))
        const { error: procErr } = await supabase.from('service_processes').insert(processesToInsert)
        if (procErr) throw procErr
      }

      alert('Service saved successfully!')
      setEditingService(null)
    } catch (err: any) {
      console.error('Error saving service:', err)
      alert(`Error saving service: ${err.message}`)
    } finally {
      setActionLoading(false)
    }
  }

  // Site Settings & Founder Profiles
  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault()
    setActionLoading(true)
    try {
      // 1. Save Site Settings
      const siteData = {
        id: 'main',
        name: siteForm.name,
        founder: siteForm.founder,
        tagline: siteForm.tagline,
        description: siteForm.description,
        url: siteForm.url,
        email: siteForm.email,
        phone: siteForm.phone,
        phone_href: siteForm.phone_href,
        whatsapp: siteForm.whatsapp,
        address_line1: siteForm.address_line1,
        address_line2: siteForm.address_line2,
        address_region: siteForm.address_region,
        hours: siteForm.hours,
        regions: siteForm.regions.split(',').map((x: string) => x.trim()).filter(Boolean),
        stats: site.stats, // retain original stats block, editable via JSON if needed
      }

      const { error: siteErr } = await supabase
        .from('site_settings')
        .upsert(siteData, { onConflict: 'id' })

      if (siteErr) throw siteErr

      // 2. Save Founder Settings
      const founderData = {
        id: 'main',
        name: founderForm.name,
        role: founderForm.role,
        portrait: founderForm.portrait,
        signature_image: founderForm.signature_image || null,
        bio: founderForm.bio.split('\n\n').filter(Boolean),
        credentials: founderForm.credentials.split('\n').filter(Boolean),
        philosophy: founder.philosophy, // retain unchanged structure
        stats: founder.stats,
      }

      const { error: founderErr } = await supabase
        .from('founder_profile')
        .upsert(founderData, { onConflict: 'id' })

      if (founderErr) throw founderErr

      alert('General settings saved successfully!')
    } catch (err: any) {
      console.error('Error saving settings:', err)
      alert(`Error saving settings: ${err.message}`)
    } finally {
      setActionLoading(false)
    }
  }

  // If loading session check, show loading
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-sand border-t-bronze" />
      </div>
    )
  }

  // Not Logged In: Show Login View
  if (!session) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-ink p-4">
        <m.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: easeLuxe }}
          className="w-full max-w-md border border-ivory/10 bg-ivory/5 p-8 backdrop-blur-md rounded-2xl"
        >
          <div className="text-center">
            <h1 className="font-serif text-3xl text-ivory">Studio Admin</h1>
            <p className="mt-2 text-sm text-ivory/60">Log in to manage Kaarkhanaa backend data</p>
          </div>

          <form onSubmit={handleLogin} className="mt-8 space-y-6">
            {authError && (
              <div className="rounded-lg bg-bronze/20 border border-bronze/30 p-3.5 text-center text-xs text-sand">
                {authError}
              </div>
            )}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-sand">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-md border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-bronze focus:outline-none"
                placeholder="admin@kaarkhanaa.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-[0.14em] text-sand">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-md border border-ivory/15 bg-transparent px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-bronze focus:outline-none"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="flex w-full justify-center rounded-full bg-ivory py-3.5 text-sm font-semibold text-ink transition hover:bg-cream"
            >
              Sign In
            </button>
          </form>
        </m.div>
      </section>
    )
  }

  // Logged In: Show Admin Dashboard
  return (
    <div className="min-h-screen bg-ivory pt-28 pb-16 md:pt-32">
      <div className="container-x">
        {/* Header bar */}
        <header className="flex flex-col justify-between gap-4 border-b border-beige pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl text-ink">Dashboard</h1>
            <p className="text-sm text-graphite">Manage your site settings, enquiries, and portfolio contents</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-xs font-semibold text-charcoal hover:bg-cream"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </header>

        {/* Layout grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Navigation sidebar */}
          <aside className="lg:col-span-3">
            <nav className="flex flex-row flex-wrap gap-2 lg:flex-col">
              {[
                { id: 'enquiries', label: 'Inquiry Submissions', Icon: Mail },
                { id: 'projects', label: 'Manage Projects', Icon: Briefcase },
                { id: 'services', label: 'Manage Services', Icon: Building },
                { id: 'settings', label: 'General Settings', Icon: Settings },
              ].map(({ id, label, Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    setActiveTab(id as any)
                    setEditingProject(null)
                    setEditingService(null)
                    setIsAddingProject(false)
                  }}
                  className={`flex items-center gap-3.5 rounded-xl px-4.5 py-3.5 text-sm font-medium transition-all duration-300 w-full text-left ${
                    activeTab === id
                      ? 'bg-ink text-ivory shadow-sm'
                      : 'text-charcoal/70 hover:bg-cream hover:text-charcoal'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main workspace panels */}
          <main className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {/* enquiries tab */}
              {activeTab === 'enquiries' && (
                <m.div
                  key="enquiries"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-beige bg-cream/30 p-6 md:p-8"
                >
                  <div className="flex items-center justify-between border-b border-beige pb-4 mb-6">
                    <h2 className="font-serif text-2xl text-ink">Inquiries</h2>
                    <button
                      onClick={() => fetchEnquiries(1)}
                      className="text-xs font-medium text-bronze hover:underline"
                    >
                      Refresh list
                    </button>
                  </div>

                  {inquiriesLoading ? (
                    <div className="py-20 text-center text-graphite">Loading inquiries...</div>
                  ) : enquiries.length === 0 ? (
                    <div className="py-20 text-center text-graphite">No enquiries submitted yet.</div>
                  ) : (
                    <div className="space-y-4">
                      {enquiries.map((enq) => (
                        <div
                          key={enq.id}
                          className={`rounded-xl border p-5 transition-all ${
                            enq.status === 'unread'
                              ? 'border-bronze bg-bronze/5 shadow-[0_2px_8px_rgba(180,83,9,0.05)]'
                              : 'border-beige bg-cream/10'
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <h3 className="font-semibold text-ink text-lg">{enq.name}</h3>
                              <p className="text-xs text-ash mt-0.5">
                                {new Date(enq.created_at).toLocaleString()} · {enq.location || 'No Location'}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => toggleInquiryStatus(enq.id, enq.status)}
                                className={`rounded-full px-3 py-1.5 text-xs font-semibold border ${
                                  enq.status === 'unread'
                                    ? 'bg-bronze text-ivory border-bronze'
                                    : 'bg-transparent text-charcoal border-charcoal/20 hover:bg-cream'
                                }`}
                              >
                                {enq.status === 'unread' ? 'Mark Read' : 'Mark Unread'}
                              </button>
                              <button
                                onClick={() => deleteInquiry(enq.id)}
                                className="rounded-full border border-charcoal/20 p-2 text-charcoal/60 hover:border-bronze hover:text-bronze"
                                aria-label="Delete enquiry"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-4 grid gap-3 sm:grid-cols-3 text-xs bg-cream/50 p-3 rounded-lg border border-beige/60">
                            <div>
                              <span className="font-medium text-ash">Email: </span>
                              <a href={`mailto:${enq.email}`} className="text-bronze hover:underline">
                                {enq.email}
                              </a>
                            </div>
                            <div>
                              <span className="font-medium text-ash">Phone: </span>
                              <a href={`tel:${enq.phone}`} className="text-bronze hover:underline">
                                {enq.phone}
                              </a>
                            </div>
                            <div>
                              <span className="font-medium text-ash">Request: </span>
                              <span className="text-ink">
                                {enq.service || 'General'} ({enq.budget || 'Any budget'})
                              </span>
                            </div>
                          </div>

                          <p className="mt-4 text-sm leading-relaxed text-graphite whitespace-pre-wrap bg-ivory/40 p-4 rounded-lg border border-beige/40">
                            {enq.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pagination Controls */}
                  {totalInquiries > INQUIRIES_PER_PAGE && (
                    <div className="mt-8 flex items-center justify-between border-t border-beige pt-6">
                      <button
                        type="button"
                        disabled={inquiriesPage === 1}
                        onClick={() => fetchEnquiries(inquiriesPage - 1)}
                        className="rounded-full border border-charcoal/20 px-4 py-2 text-xs font-semibold text-charcoal hover:bg-cream disabled:opacity-40"
                      >
                        &larr; Previous
                      </button>
                      <span className="text-xs text-graphite font-medium">
                        Page {inquiriesPage} of {Math.ceil(totalInquiries / INQUIRIES_PER_PAGE)} ({totalInquiries} total)
                      </span>
                      <button
                        type="button"
                        disabled={inquiriesPage >= Math.ceil(totalInquiries / INQUIRIES_PER_PAGE)}
                        onClick={() => fetchEnquiries(inquiriesPage + 1)}
                        className="rounded-full border border-charcoal/20 px-4 py-2 text-xs font-semibold text-charcoal hover:bg-cream disabled:opacity-40"
                      >
                        Next &rarr;
                      </button>
                    </div>
                  )}
                </m.div>
              )}

              {/* projects tab */}
              {activeTab === 'projects' && (
                <m.div
                  key="projects"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-beige bg-cream/30 p-6 md:p-8"
                >
                  {!editingProject && !isAddingProject ? (
                    <>
                      <div className="flex items-center justify-between border-b border-beige pb-4 mb-6">
                        <h2 className="font-serif text-2xl text-ink">Projects Portfolio</h2>
                        <button
                          onClick={() => {
                            setEditingProject({
                              id: 'p' + Math.random().toString(36).substring(2, 6),
                              title: '',
                              slug: '',
                              category: 'Residential',
                              location: '',
                              area: '',
                              year: '2026',
                              summary: '',
                              description: '',
                              client: '',
                              goals: '',
                              challenge: '',
                              solution: '',
                              materials: '',
                              coverImage: '',
                              galleryImages: [],
                              beforeAfter: [],
                              testimonial: { quote: '', author: '', relation: '' },
                              featured: false,
                            })
                            setIsAddingProject(true)
                          }}
                          className="flex items-center gap-1.5 rounded-full bg-ink px-4.5 py-2.5 text-xs font-semibold text-ivory hover:bg-charcoal"
                        >
                          <Plus className="h-4 w-4" />
                          Add Project
                        </button>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        {projects.map((proj) => (
                          <div key={proj.id} className="rounded-xl border border-beige bg-cream/50 p-4 flex gap-4">
                            <div className="h-20 w-20 shrink-0 bg-cream rounded-lg overflow-hidden border border-beige">
                              <img
                                src={supabase.storage.from('kaarkhanaa-images').getPublicUrl(proj.coverImage).data.publicUrl.includes('uploads') 
                                  ? supabase.storage.from('kaarkhanaa-images').getPublicUrl(proj.coverImage).data.publicUrl 
                                  : `https://images.unsplash.com/${proj.coverImage}?w=150`}
                                alt={proj.title}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-ink truncate">{proj.title}</h3>
                              <p className="text-xs text-ash mt-0.5">{proj.category} · {proj.year}</p>
                              <div className="mt-3 flex gap-2">
                                <button
                                  onClick={() => {
                                    setEditingProject({
                                      ...proj,
                                      goals: proj.goals.join('\n'),
                                      materials: proj.materials.join(', '),
                                    })
                                    setIsAddingProject(false)
                                  }}
                                  className="text-xs font-semibold text-bronze hover:underline"
                                >
                                  Edit details
                                </button>
                                <button
                                  onClick={() => deleteProject(proj.id)}
                                  className="text-xs font-semibold text-red-700 hover:underline ml-auto"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    // Edit project form
                    <form onSubmit={saveProject} className="space-y-6">
                      <div className="flex items-center justify-between border-b border-beige pb-4">
                        <h2 className="font-serif text-2xl text-ink">
                          {isAddingProject ? 'Add Project' : 'Edit Project'}
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(null)
                            setIsAddingProject(false)
                          }}
                          className="text-sm text-graphite hover:underline"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Project ID
                          </label>
                          <input
                            type="text"
                            required
                            disabled={!isAddingProject}
                            value={editingProject.id}
                            onChange={(e) => setEditingProject({ ...editingProject, id: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. p01"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Project Category
                          </label>
                          <select
                            value={editingProject.category}
                            onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                          >
                            <option value="Residential">Residential</option>
                            <option value="Commercial">Commercial</option>
                            <option value="Luxury Villas">Luxury Villas</option>
                            <option value="Apartments">Apartments</option>
                            <option value="Office Spaces">Office Spaces</option>
                          </select>
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Project Title
                          </label>
                          <input
                            type="text"
                            required
                            value={editingProject.title}
                            onChange={(e) => {
                              const t = e.target.value
                              const s = t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                              setEditingProject({ ...editingProject, title: t, slug: s })
                            }}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. The Quiet House"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Slug (auto-generated)
                          </label>
                          <input
                            type="text"
                            required
                            value={editingProject.slug}
                            onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. the-quiet-house"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Location
                          </label>
                          <input
                            type="text"
                            required
                            value={editingProject.location}
                            onChange={(e) => setEditingProject({ ...editingProject, location: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. Vasant Vihar, Delhi"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Built-up Area
                          </label>
                          <input
                            type="text"
                            required
                            value={editingProject.area}
                            onChange={(e) => setEditingProject({ ...editingProject, area: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. 4,200 sq.ft."
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Completion Year
                          </label>
                          <input
                            type="number"
                            required
                            value={editingProject.year}
                            onChange={(e) => setEditingProject({ ...editingProject, year: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. 2024"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Client Description
                          </label>
                          <input
                            type="text"
                            required
                            value={editingProject.client}
                            onChange={(e) => setEditingProject({ ...editingProject, client: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. A family of four"
                          />
                        </div>

                        {/* File Upload for Cover Image */}
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Cover Image
                          </label>
                          <div className="mt-2 flex items-center gap-4">
                            <input
                              type="text"
                              required
                              value={editingProject.coverImage}
                              onChange={(e) => setEditingProject({ ...editingProject, coverImage: e.target.value })}
                              className="flex-1 rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                              placeholder="Unsplash ID or custom URL"
                            />
                            <label className="flex items-center gap-1.5 rounded-md border border-charcoal/20 bg-cream/50 px-4 py-2.5 text-xs font-semibold text-charcoal cursor-pointer hover:bg-cream">
                              <Upload className="h-4 w-4" />
                              Upload Image
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0]
                                  if (file) {
                                    const url = await handleImageUpload(file)
                                    if (url) {
                                      setEditingProject({ ...editingProject, coverImage: url })
                                    }
                                  }
                                }}
                              />
                            </label>
                          </div>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Short Summary (shown on cards)
                          </label>
                          <textarea
                            rows={2}
                            required
                            value={editingProject.summary}
                            onChange={(e) => setEditingProject({ ...editingProject, summary: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="One-line project caption summary..."
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Full Description
                          </label>
                          <textarea
                            rows={4}
                            required
                            value={editingProject.description}
                            onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Complete project story..."
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            The Challenge
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={editingProject.challenge}
                            onChange={(e) => setEditingProject({ ...editingProject, challenge: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Briefly state the challenges faced..."
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            The Solution
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={editingProject.solution}
                            onChange={(e) => setEditingProject({ ...editingProject, solution: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Briefly describe the spatial solution..."
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Goals (one per line)
                          </label>
                          <textarea
                            rows={3}
                            value={editingProject.goals}
                            onChange={(e) => setEditingProject({ ...editingProject, goals: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Goal 1&#10;Goal 2..."
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Materials (comma separated)
                          </label>
                          <textarea
                            rows={3}
                            value={editingProject.materials}
                            onChange={(e) => setEditingProject({ ...editingProject, materials: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Lime plaster, European oak, Stone..."
                          />
                        </div>

                        {/* Testimonial details */}
                        <div className="sm:col-span-2 border-t border-beige pt-4 mt-2">
                          <h3 className="font-serif text-lg text-ink mb-3">Project Testimonial</h3>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                                Quote
                              </label>
                              <textarea
                                rows={2}
                                value={editingProject.testimonial?.quote || ''}
                                onChange={(e) =>
                                  setEditingProject({
                                    ...editingProject,
                                    testimonial: { ...editingProject.testimonial, quote: e.target.value },
                                  })
                                }
                                className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                                placeholder="Homeowner review quote..."
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                                Author Name
                              </label>
                              <input
                                type="text"
                                value={editingProject.testimonial?.author || ''}
                                onChange={(e) =>
                                  setEditingProject({
                                    ...editingProject,
                                    testimonial: { ...editingProject.testimonial, author: e.target.value },
                                  })
                                }
                                className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                                placeholder="Rhea & Karan Malhotra"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                                Relation
                              </label>
                              <input
                                type="text"
                                value={editingProject.testimonial?.relation || ''}
                                onChange={(e) =>
                                  setEditingProject({
                                    ...editingProject,
                                    testimonial: { ...editingProject.testimonial, relation: e.target.value },
                                  })
                                }
                                className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                                placeholder="Homeowners"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Featured trigger */}
                        <div className="sm:col-span-2 flex items-center gap-3 mt-4">
                          <input
                            type="checkbox"
                            id="proj-featured"
                            checked={editingProject.featured}
                            onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                            className="h-5 w-5 rounded border-charcoal/20 text-bronze focus:ring-bronze"
                          />
                          <label htmlFor="proj-featured" className="text-sm font-semibold uppercase tracking-wider text-charcoal">
                            Feature this project on the Home page
                          </label>
                        </div>
                      </div>

                      <div className="border-t border-beige pt-6 flex gap-4">
                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-ivory hover:bg-charcoal disabled:opacity-60"
                        >
                          {actionLoading ? 'Saving...' : 'Save Project'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProject(null)
                            setIsAddingProject(false)
                          }}
                          className="rounded-full border border-charcoal/20 px-8 py-3.5 text-sm font-semibold text-charcoal hover:bg-cream"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </m.div>
              )}

              {/* services tab */}
              {activeTab === 'services' && (
                <m.div
                  key="services"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-beige bg-cream/30 p-6 md:p-8"
                >
                  {!editingService ? (
                    <>
                      <div className="border-b border-beige pb-4 mb-6">
                        <h2 className="font-serif text-2xl text-ink">Services List</h2>
                        <p className="text-sm text-graphite">Click a service to edit tagline, timeline, and deliverables</p>
                      </div>

                      <div className="space-y-4">
                        {services.map((svc) => (
                          <div
                            key={svc.id}
                            onClick={() =>
                              setEditingService({
                                ...svc,
                                deliverables: svc.deliverables.join('\n'),
                              })
                            }
                            className="rounded-xl border border-beige bg-cream/50 p-5 flex items-center justify-between cursor-pointer hover:border-bronze hover:bg-cream transition-all"
                          >
                            <div>
                              <h3 className="font-semibold text-ink text-lg">{svc.title}</h3>
                              <p className="text-sm text-ash mt-0.5">{svc.tagline}</p>
                              <p className="text-xs text-bronze mt-2 font-medium">Timeline: {svc.timeline}</p>
                            </div>
                            <span className="text-xs font-semibold uppercase text-bronze tracking-wider">
                              Edit Details &rarr;
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <form onSubmit={saveService} className="space-y-6">
                      <div className="flex items-center justify-between border-b border-beige pb-4">
                        <h2 className="font-serif text-2xl text-ink">Edit Service: {editingService.title}</h2>
                        <button
                          type="button"
                          onClick={() => setEditingService(null)}
                          className="text-sm text-graphite hover:underline"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Timeline Description
                          </label>
                          <input
                            type="text"
                            required
                            value={editingService.timeline}
                            onChange={(e) => setEditingService({ ...editingService, timeline: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. 12 - 20 weeks"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Icon class identifier
                          </label>
                          <input
                            type="text"
                            required
                            value={editingService.icon}
                            onChange={(e) => setEditingService({ ...editingService, icon: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="e.g. Home, Building2, KeyRound"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Tagline
                          </label>
                          <input
                            type="text"
                            required
                            value={editingService.tagline}
                            onChange={(e) => setEditingService({ ...editingService, tagline: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Short summary tagline..."
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Overview text
                          </label>
                          <textarea
                            rows={3}
                            required
                            value={editingService.overview}
                            onChange={(e) => setEditingService({ ...editingService, overview: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Complete service overview description..."
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                            Deliverables list (one per line)
                          </label>
                          <textarea
                            rows={4}
                            required
                            value={editingService.deliverables}
                            onChange={(e) => setEditingService({ ...editingService, deliverables: e.target.value })}
                            className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            placeholder="Deliverable 1&#10;Deliverable 2..."
                          />
                        </div>
                      </div>

                      <div className="border-t border-beige pt-6 flex gap-4">
                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="rounded-full bg-ink px-8 py-3.5 text-sm font-semibold text-ivory hover:bg-charcoal disabled:opacity-60"
                        >
                          {actionLoading ? 'Saving...' : 'Save Service'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingService(null)}
                          className="rounded-full border border-charcoal/20 px-8 py-3.5 text-sm font-semibold text-charcoal hover:bg-cream"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </m.div>
              )}

              {/* settings tab */}
              {activeTab === 'settings' && (
                <m.div
                  key="settings"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-beige bg-cream/30 p-6 md:p-8"
                >
                  {siteForm && founderForm ? (
                    <form onSubmit={saveSettings} className="space-y-8">
                      {/* Site configurations */}
                      <div>
                        <h2 className="font-serif text-2xl text-ink border-b border-beige pb-3 mb-6">
                          Site Metadata & Contact
                        </h2>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Brand Name
                            </label>
                            <input
                              type="text"
                              required
                              value={siteForm.name}
                              onChange={(e) => setSiteForm({ ...siteForm, name: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Principal Founder
                            </label>
                            <input
                              type="text"
                              required
                              value={siteForm.founder}
                              onChange={(e) => setSiteForm({ ...siteForm, founder: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Tagline
                            </label>
                            <input
                              type="text"
                              required
                              value={siteForm.tagline}
                              onChange={(e) => setSiteForm({ ...siteForm, tagline: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Site Description
                            </label>
                            <textarea
                              rows={2}
                              required
                              value={siteForm.description}
                              onChange={(e) => setSiteForm({ ...siteForm, description: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Contact Email
                            </label>
                            <input
                              type="email"
                              required
                              value={siteForm.email}
                              onChange={(e) => setSiteForm({ ...siteForm, email: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Phone Number
                            </label>
                            <input
                              type="text"
                              required
                              value={siteForm.phone}
                              onChange={(e) => setSiteForm({ ...siteForm, phone: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              WhatsApp Link
                            </label>
                            <input
                              type="text"
                              required
                              value={siteForm.whatsapp}
                              onChange={(e) => setSiteForm({ ...siteForm, whatsapp: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Hours
                            </label>
                            <input
                              type="text"
                              required
                              value={siteForm.hours}
                              onChange={(e) => setSiteForm({ ...siteForm, hours: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-2 grid gap-4 sm:grid-cols-3">
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                                Address Line 1
                              </label>
                              <input
                                type="text"
                                required
                                value={siteForm.address_line1}
                                onChange={(e) => setSiteForm({ ...siteForm, address_line1: e.target.value })}
                                className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                                Address Line 2
                              </label>
                              <input
                                type="text"
                                required
                                value={siteForm.address_line2}
                                onChange={(e) => setSiteForm({ ...siteForm, address_line2: e.target.value })}
                                className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                                Region
                              </label>
                              <input
                                type="text"
                                required
                                value={siteForm.address_region}
                                onChange={(e) => setSiteForm({ ...siteForm, address_region: e.target.value })}
                                className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Founder profile configurations */}
                      <div>
                        <h2 className="font-serif text-2xl text-ink border-b border-beige pb-3 mb-6">
                          Founder Profile Details
                        </h2>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Principal Name
                            </label>
                            <input
                              type="text"
                              required
                              value={founderForm.name}
                              onChange={(e) => setFounderForm({ ...founderForm, name: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Principal Role
                            </label>
                            <input
                              type="text"
                              required
                              value={founderForm.role}
                              onChange={(e) => setFounderForm({ ...founderForm, role: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Founder Bio (use empty lines for paragraphs)
                            </label>
                            <textarea
                              rows={5}
                              required
                              value={founderForm.bio}
                              onChange={(e) => setFounderForm({ ...founderForm, bio: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                              Credentials / Press feature titles (one per line)
                            </label>
                            <textarea
                              rows={3}
                              required
                              value={founderForm.credentials}
                              onChange={(e) => setFounderForm({ ...founderForm, credentials: e.target.value })}
                              className="mt-2 w-full rounded-md border border-charcoal/20 bg-transparent px-4 py-2.5 text-sm focus:border-bronze focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="border-t border-beige pt-6">
                        <button
                          type="submit"
                          disabled={actionLoading}
                          className="rounded-full bg-ink px-10 py-4 text-sm font-semibold text-ivory hover:bg-charcoal disabled:opacity-60"
                        >
                          {actionLoading ? 'Saving Settings...' : 'Save General Settings'}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="py-20 text-center text-graphite">Initializing settings form...</div>
                  )}
                </m.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  )
}
