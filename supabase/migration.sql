-- Supabase Initial Migration Schema for Kaarkhanaa
-- Copy this content and paste it into your Supabase Dashboard SQL Editor, then run it.

-- 1. Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id TEXT PRIMARY KEY DEFAULT 'main',
  name TEXT NOT NULL,
  founder TEXT NOT NULL,
  tagline TEXT NOT NULL,
  description TEXT NOT NULL,
  url TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  phone_href TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT NOT NULL,
  address_region TEXT NOT NULL,
  hours TEXT NOT NULL,
  regions TEXT[] NOT NULL DEFAULT '{}',
  social_instagram TEXT NOT NULL,
  social_linkedin TEXT NOT NULL,
  social_pinterest TEXT NOT NULL,
  social_facebook TEXT NOT NULL,
  stats JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Create founder_profile table
CREATE TABLE IF NOT EXISTS founder_profile (
  id TEXT PRIMARY KEY DEFAULT 'main',
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  portrait TEXT NOT NULL,
  signature_image TEXT,
  bio TEXT[] NOT NULL DEFAULT '{}',
  credentials TEXT[] NOT NULL DEFAULT '{}',
  philosophy JSONB NOT NULL DEFAULT '[]'::jsonb, -- array of {title, body}
  stats JSONB NOT NULL DEFAULT '[]'::jsonb, -- array of {value, label}
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Create services table
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT NOT NULL,
  icon TEXT NOT NULL,
  overview TEXT NOT NULL,
  timeline TEXT NOT NULL,
  image TEXT NOT NULL,
  deliverables TEXT[] NOT NULL DEFAULT '{}',
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Create service_processes table
CREATE TABLE IF NOT EXISTS service_processes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id TEXT REFERENCES services(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

-- 5. Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id TEXT PRIMARY KEY,
  quote TEXT NOT NULL,
  author TEXT NOT NULL,
  role TEXT NOT NULL,
  location TEXT NOT NULL,
  rating INT NOT NULL DEFAULT 5,
  avatar TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  location TEXT NOT NULL,
  area TEXT NOT NULL,
  year INT NOT NULL,
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  client TEXT NOT NULL,
  goals TEXT[] NOT NULL DEFAULT '{}',
  challenge TEXT NOT NULL,
  solution TEXT NOT NULL,
  materials TEXT[] NOT NULL DEFAULT '{}',
  cover_image TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT false,
  testimonial_quote TEXT,
  testimonial_author TEXT,
  testimonial_relation TEXT,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 7. Create project_gallery_images table
CREATE TABLE IF NOT EXISTS project_gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  src TEXT NOT NULL,
  alt TEXT NOT NULL,
  caption TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

-- 8. Create project_before_after table
CREATE TABLE IF NOT EXISTS project_before_after (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id TEXT REFERENCES projects(id) ON DELETE CASCADE,
  before_src TEXT NOT NULL,
  after_src TEXT NOT NULL,
  label TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

-- 9. Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT,
  service TEXT,
  budget TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'unread', -- 'unread', 'read', 'archived'
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 10. Enable Row Level Security (RLS)
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE founder_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_processes ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_before_after ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- 11. Create read access policies for public users (anonymous)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'site_settings') THEN
    CREATE POLICY "Allow public read access" ON site_settings FOR SELECT USING (true);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'founder_profile') THEN
    CREATE POLICY "Allow public read access" ON founder_profile FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'services') THEN
    CREATE POLICY "Allow public read access" ON services FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'service_processes') THEN
    CREATE POLICY "Allow public read access" ON service_processes FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'testimonials') THEN
    CREATE POLICY "Allow public read access" ON testimonials FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'projects') THEN
    CREATE POLICY "Allow public read access" ON projects FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'project_gallery_images') THEN
    CREATE POLICY "Allow public read access" ON project_gallery_images FOR SELECT USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'project_before_after') THEN
    CREATE POLICY "Allow public read access" ON project_before_after FOR SELECT USING (true);
  END IF;
END
$$;

-- 12. Create write access policies for contact submissions (everyone can submit, admins can read/update)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public insert submissions' AND tablename = 'contact_submissions') THEN
    CREATE POLICY "Allow public insert submissions" ON contact_submissions FOR INSERT WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow authenticated read submissions' AND tablename = 'contact_submissions') THEN
    CREATE POLICY "Allow authenticated read submissions" ON contact_submissions FOR SELECT TO authenticated USING (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow authenticated update submissions' AND tablename = 'contact_submissions') THEN
    CREATE POLICY "Allow authenticated update submissions" ON contact_submissions FOR UPDATE TO authenticated USING (true);
  END IF;
END
$$;

-- 13. Create admin management access (authenticated users get full control of data)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'site_settings') THEN
    CREATE POLICY "Allow admin write" ON site_settings TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'founder_profile') THEN
    CREATE POLICY "Allow admin write" ON founder_profile TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'services') THEN
    CREATE POLICY "Allow admin write" ON services TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'service_processes') THEN
    CREATE POLICY "Allow admin write" ON service_processes TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'testimonials') THEN
    CREATE POLICY "Allow admin write" ON testimonials TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'projects') THEN
    CREATE POLICY "Allow admin write" ON projects TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'project_gallery_images') THEN
    CREATE POLICY "Allow admin write" ON project_gallery_images TO authenticated USING (true) WITH CHECK (true);
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'project_before_after') THEN
    CREATE POLICY "Allow admin write" ON project_before_after TO authenticated USING (true) WITH CHECK (true);
  END IF;
END
$$;

-- 14. Create automated update trigger function for updated_at column
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = now();
   RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
DROP TRIGGER IF EXISTS update_site_settings_updated_at ON site_settings;
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE
ON site_settings FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

DROP TRIGGER IF EXISTS update_founder_profile_updated_at ON founder_profile;
CREATE TRIGGER update_founder_profile_updated_at BEFORE UPDATE
ON founder_profile FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- 15. Create Storage Bucket for Custom Image Uploads
INSERT INTO storage.buckets (id, name, public)
VALUES ('kaarkhanaa-images', 'kaarkhanaa-images', true)
ON CONFLICT (id) DO NOTHING;

-- RLS policies for storage objects (allowing public reads, admin auth edits)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow public read access' AND tablename = 'objects' AND schemaname = 'storage') THEN
    CREATE POLICY "Allow public read access" ON storage.objects FOR SELECT USING (bucket_id = 'kaarkhanaa-images');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Allow admin write' AND tablename = 'objects' AND schemaname = 'storage') THEN
    CREATE POLICY "Allow admin write" ON storage.objects FOR ALL TO authenticated USING (bucket_id = 'kaarkhanaa-images') WITH CHECK (bucket_id = 'kaarkhanaa-images');
  END IF;
END
$$;

