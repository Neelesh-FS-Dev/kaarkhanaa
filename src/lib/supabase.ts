import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

// Export the Supabase client instance.
// This client is safe for use on the client-side (anonymous policies).
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
