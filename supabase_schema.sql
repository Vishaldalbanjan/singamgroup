-- ============================================================================
-- SINGAM GROUPS - SUPABASE PRODUCTION SCHEMA, STORAGE, RLS & SEED DATA
-- Paste this entire script into your Supabase SQL Editor and click "Run".
-- ============================================================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. TABLES
-- ============================================================================

-- 1A. Leadership Table (Founders, Co-Founders, Directors, Managers)
CREATE TABLE IF NOT EXISTS public.leadership (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  role_category TEXT NOT NULL CHECK (role_category IN ('Founder', 'Co-Founder', 'Director', 'Manager')),
  assigned_business TEXT DEFAULT 'Singam Groups',
  photo_url TEXT,
  bio TEXT,
  phone TEXT,
  email TEXT,
  linkedin_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 1B. Businesses Table (All Singam Group Companies & Branches)
CREATE TABLE IF NOT EXISTS public.businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  sector TEXT NOT NULL CHECK (sector IN ('Steel & Cement', 'Paints & Coatings', 'Real Estate', 'Agro & Rice', 'Trading')),
  tagline TEXT,
  description TEXT,
  key_offerings TEXT[] NOT NULL DEFAULT '{}',
  banner_image_url TEXT,
  branch_phone TEXT,
  branch_address TEXT,
  map_link TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 1C. Site Settings Table (Single-row Global Configuration: id = 1)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  brand_name TEXT NOT NULL DEFAULT 'Singam Groups',
  tagline TEXT NOT NULL DEFAULT 'Build Together... Grow Together...',
  logo_url TEXT DEFAULT '/images/singam-lion-logo.jpg',
  hero_headline TEXT DEFAULT 'Living Better, Doing Better',
  hero_subheadline TEXT DEFAULT 'Embodies our commitment to driving growth, fostering innovation and improving lives while building strong infrastructure for future generations across Karnataka.',
  hero_bg_url TEXT DEFAULT 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85',
  about_title TEXT DEFAULT 'Built on Trust. Made for Karnataka.',
  about_description TEXT DEFAULT 'Singam Groups started right here in Karnataka with a single goal: to make it simple, honest, and affordable for people to build their dream homes and run their businesses. Across our 8 businesses and 4 regional hubs, we provide certified TMT steel, brand cement, Singam Colours paints, clear-title residential plots, and laser-cleaned Sona Masoori rice directly from local farmers.',
  stat_1_value TEXT DEFAULT '8+',
  stat_1_label TEXT DEFAULT 'Group Companies',
  stat_2_value TEXT DEFAULT '4',
  stat_2_label TEXT DEFAULT 'Regional Hubs',
  stat_3_value TEXT DEFAULT '5+',
  stat_3_label TEXT DEFAULT 'Industry Sectors',
  stat_4_value TEXT DEFAULT '100%',
  stat_4_label TEXT DEFAULT 'Quality & Trust',
  hq_address TEXT DEFAULT 'Main Commercial Road, Opposite APMC Yard, Gangavathi - 583227, Koppal District, Karnataka, India',
  primary_phone TEXT DEFAULT '+91 8533 295 888',
  whatsapp_number TEXT DEFAULT '+91 8533 295 889',
  official_email TEXT DEFAULT 'corporate@singamgroups.com',
  hero_slides JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 1D. Inquiries Table (Customer & Partner Form Submissions)
CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  selected_business TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'Closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 1E. Testimonials Table (Customer & Partner Reviews)
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_role TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'Gangavathi',
  business_tag TEXT DEFAULT 'Singam Groups',
  quote TEXT NOT NULL,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helpful Indexes for Ordering & Filtering
CREATE INDEX IF NOT EXISTS idx_leadership_order ON public.leadership (display_order ASC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_businesses_order ON public.businesses (display_order ASC, created_at ASC);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON public.inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_order ON public.testimonials (display_order ASC, created_at ASC);

-- ============================================================================
-- 2. PERMISSIONS (GRANTS) & ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.leadership, public.businesses, public.site_settings, public.testimonials TO anon;
GRANT INSERT ON public.inquiries TO anon;
GRANT ALL ON public.leadership, public.businesses, public.site_settings, public.inquiries, public.testimonials TO authenticated;

ALTER TABLE public.leadership ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Drop existing policies cleanly if re-running script
DROP POLICY IF EXISTS "Public read leadership" ON public.leadership;
DROP POLICY IF EXISTS "Admin full access leadership" ON public.leadership;
DROP POLICY IF EXISTS "Public read businesses" ON public.businesses;
DROP POLICY IF EXISTS "Admin full access businesses" ON public.businesses;
DROP POLICY IF EXISTS "Public read site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Admin full access site_settings" ON public.site_settings;
DROP POLICY IF EXISTS "Public insert inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Admin full access inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Public read testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin full access testimonials" ON public.testimonials;

-- Leadership: Public (anon) read-only; Authenticated admin full CRUD
CREATE POLICY "Public read leadership"
  ON public.leadership
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Admin full access leadership"
  ON public.leadership
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Businesses: Public (anon) read-only; Authenticated admin full CRUD
CREATE POLICY "Public read businesses"
  ON public.businesses
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Admin full access businesses"
  ON public.businesses
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Site Settings: Public (anon) read-only; Authenticated admin full CRUD
CREATE POLICY "Public read site_settings"
  ON public.site_settings
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Admin full access site_settings"
  ON public.site_settings
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Inquiries: Public (anon) INSERT-only; Authenticated admin full CRUD
CREATE POLICY "Public insert inquiries"
  ON public.inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Admin full access inquiries"
  ON public.inquiries
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Testimonials: Public (anon) read-only; Authenticated admin full CRUD
CREATE POLICY "Public read testimonials"
  ON public.testimonials
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Admin full access testimonials"
  ON public.testimonials
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- 3. STORAGE BUCKET & STORAGE RLS ('singam-media')
-- ============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES ('singam-media', 'singam-media', true)
ON CONFLICT (id) DO UPDATE SET public = true;

DROP POLICY IF EXISTS "Public view singam-media" ON storage.objects;
DROP POLICY IF EXISTS "Admin upload singam-media" ON storage.objects;
DROP POLICY IF EXISTS "Admin update singam-media" ON storage.objects;
DROP POLICY IF EXISTS "Admin delete singam-media" ON storage.objects;

CREATE POLICY "Public view singam-media"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'singam-media');

CREATE POLICY "Admin upload singam-media"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'singam-media');

CREATE POLICY "Admin update singam-media"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (bucket_id = 'singam-media')
  WITH CHECK (bucket_id = 'singam-media');

CREATE POLICY "Admin delete singam-media"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (bucket_id = 'singam-media');

-- ============================================================================
-- 4. ENABLE REALTIME UPDATES (Optional instant sync to visitor browsers)
-- ============================================================================

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'leadership'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.leadership;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'businesses'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.businesses;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'site_settings'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.site_settings;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'testimonials'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.testimonials;
  END IF;
END $$;

-- ============================================================================
-- 5. SEED DATA (Site Settings, 8 Businesses, 4 Initial Leadership Profiles)
-- ============================================================================

-- 5A. Default Site Settings (Single Row id = 1)
INSERT INTO public.site_settings (
  id,
  brand_name,
  tagline,
  logo_url,
  hero_headline,
  hero_subheadline,
  hero_bg_url,
  about_title,
  about_description,
  stat_1_value, stat_1_label,
  stat_2_value, stat_2_label,
  stat_3_value, stat_3_label,
  stat_4_value, stat_4_label,
  hq_address,
  primary_phone,
  whatsapp_number,
  official_email
) VALUES (
  1,
  'Singam Groups',
  'Build Together... Grow Together...',
  '/images/singam-lion-logo.jpg',
  'Living Better, Doing Better',
  'Embodies our commitment to driving growth, fostering innovation and improving lives while building strong infrastructure for future generations across Karnataka.',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85',
  'Built on Trust. Made for Karnataka.',
  'Singam Groups started right here in Karnataka with a single goal: to make it simple, honest, and affordable for people to build their dream homes and run their businesses. Across our 8 businesses and 4 regional hubs, we provide certified TMT steel, brand cement, Singam Colours paints, clear-title residential plots, and laser-cleaned Sona Masoori rice directly from local farmers.',
  '8+', 'Group Companies',
  '4', 'Regional Hubs',
  '5+', 'Industry Sectors',
  '100%', 'Quality & Trust',
  'Main Commercial Road, Opposite APMC Yard, Gangavathi - 583227, Koppal District, Karnataka, India',
  '+91 8533 295 888',
  '+91 8533 295 889',
  'corporate@singamgroups.com'
) ON CONFLICT (id) DO NOTHING;

-- 5B. Seed the 8 Singam Group Businesses (only if table is empty)
INSERT INTO public.businesses (
  name, location, sector, tagline, description, key_offerings, banner_image_url, branch_phone, branch_address, map_link, display_order, is_active
)
SELECT * FROM (VALUES
  (
    'Singam Rice Corporation',
    'Gangavathi',
    'Agro & Rice',
    'Pure, Aromatic Sona Masoori Rice from Gangavathi',
    'Modern rice milling and laser cleaning technology delivering high-quality Sona Masoori rice directly from local Tungabhadra farmers.',
    ARRAY['Aged Sona Masoori Raw Rice', 'Steam & Parboiled Rice', '100% Laser Sortex Cleaned', '10kg, 25kg & 50kg Moisture-Lock Bags', 'Direct Fair-Price Farmer Procurement'],
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 888',
    'APMC Agro Industrial Corridor, Gangavathi - 583227, Koppal, Karnataka',
    'https://maps.google.com/?q=Gangavathi+Karnataka',
    1,
    true
  ),
  (
    'Singam Steels',
    'Gangavathi',
    'Steel & Cement',
    'Strong Steel Bars for Lasting Homes & Buildings',
    'We provide high-strength Fe-550D TMT steel bars, structural beams, and pipes with computerized weighbridge slips and fast truck delivery.',
    ARRAY['Fe-550D TMT Rebars', 'Steel Beams & Angles', 'Square & Round Metal Pipes', 'Colour Roofing Sheets', 'Direct Construction Site Delivery'],
    'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 889',
    'Opposite APMC Yard, Main Commercial Road, Gangavathi - 583227, Karnataka',
    'https://maps.google.com/?q=Gangavathi+Karnataka',
    2,
    true
  ),
  (
    'Singam Colours',
    'Gangavathi',
    'Paints & Coatings',
    'Colours That Roar — Beautiful & Long-Lasting Wall Paints',
    'Premium wall paints, waterproof coatings, and computer colour mixing with over 5,000 shades for homes and commercial buildings.',
    ARRAY['Luxury Interior Wall Paints', 'Weather-Proof Exterior Paints', 'Waterproofing Wall & Roof Sealants', '2-in-1 Paints & Primer', 'Computerized 5,000+ Shade Tinting'],
    '/images/singam-colours-ceo.jpg',
    '+91 8533 295 888',
    'Singam Corporate HQ, Main Commercial Road, Gangavathi - 583227, Karnataka',
    'https://maps.google.com/?q=Gangavathi+Karnataka',
    3,
    true
  ),
  (
    'Singam Trade',
    'Gangavathi',
    'Trading',
    'Fast & Reliable Wholesale Supply for Businesses',
    'Bulk trading and wholesale delivery of building goods, metals, and agricultural commodities across North Karnataka.',
    ARRAY['Bulk Building Raw Materials', 'Farm Crop & Grain Trading', 'Inter-District Truck Transport', 'Government & Contractor Supply', 'Dealer Trade Credit Support'],
    'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 888',
    'Warehousing Complex, Main Commercial Road, Gangavathi - 583227, Karnataka',
    'https://maps.google.com/?q=Gangavathi+Karnataka',
    4,
    true
  ),
  (
    'Singam Developers',
    'Gangavathi',
    'Real Estate',
    'Clear-Title Residential Plots & Prime Commercial Spaces',
    'Approved residential layouts and commercial plots in Gangavathi with tar roads, water pipelines, electricity, and clean government papers.',
    ARRAY['KUDA & Town Approved Layouts', 'Wide Tar Roads & LED Street Lights', 'Prime Highway Commercial Sites', 'Nationalized Bank Loan Assistance', '100% Clear Title & Spot Registration'],
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 888',
    'Singam Corporate Office, Gangavathi - 583227, Koppal District, Karnataka',
    'https://maps.google.com/?q=Gangavathi+Karnataka',
    5,
    true
  ),
  (
    'Singam Steels & Colours',
    'Kampli',
    'Steel & Cement',
    'Steel and Paint Under One Roof in Kampli',
    'A complete one-stop building store in Kampli where contractors and homeowners can buy steel, cement, and paints together in one visit.',
    ARRAY['Steel + Paint Combo Package', 'All TMT Rebar Sizes (8mm to 32mm)', 'Singam Colours & Decorative Paints', 'Hardware & Welding Accessories', 'Fast 2-4 Hour Local Kampli Delivery'],
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 890',
    'Main Commercial Road, Kampli - 583132, Ballari District, Karnataka',
    'https://maps.google.com/?q=Kampli+Karnataka',
    6,
    true
  ),
  (
    'SBL Tradess',
    'Basapattana',
    'Trading',
    'Building Materials Closer to Your Village & Site',
    'Reliable local supply depot in Basapattana providing cement, steel, pipes, and hardware to village builders and farmers.',
    ARRAY['Daily Builder Hardware & Cement', 'Farm & Shed Fencing Materials', 'Paints & Waterproof Primers', 'Village Doorstep Delivery', 'Flexible Small-Batch & Bulk Orders'],
    'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 891',
    'Main Road Supply Depot, Basapattana - 583229, Karnataka',
    'https://maps.google.com/?q=Basapattana+Karnataka',
    7,
    true
  ),
  (
    'Sai Steels & Cement',
    'Hagaribommanahalli (Hb.Hali)',
    'Steel & Cement',
    'Top Brand Cement and Steel in Hagaribommanahalli',
    'Certified cement from India''s top companies and high-grade construction steel for building strong, long-lasting houses and buildings.',
    ARRAY['Grade 53 & 43 OPC Cement', 'PPC & Slag Waterproof Cement', 'Primary Brand TMT Rebars', 'Fiber & Cement Roofing Sheets', 'Bulk Truckloads for Projects'],
    'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80',
    '+91 8533 295 892',
    'Station Road, Hagaribommanahalli (Hb.Hali) - 583212, Vijayanagara District, Karnataka',
    'https://maps.google.com/?q=Hagaribommanahalli+Karnataka',
    8,
    true
  )
) AS seed_businesses(name, location, sector, tagline, description, key_offerings, banner_image_url, branch_phone, branch_address, map_link, display_order, is_active)
WHERE NOT EXISTS (SELECT 1 FROM public.businesses LIMIT 1);

-- 5C. Seed 4 Initial Leadership Profiles (only if table is empty)
INSERT INTO public.leadership (
  full_name, designation, role_category, assigned_business, photo_url, bio, phone, email, linkedin_url, display_order, is_active
)
SELECT * FROM (VALUES
  (
    'Shri. Founder & Managing Director',
    'Founder & Managing Director',
    'Founder',
    'Singam Groups & Singam Colours',
    '/images/singam-colours-ceo.jpg',
    'The driving visionary behind Singam Groups and Singam Colours. Under his leadership from the Gangavathi corporate headquarters, the group has built a trusted regional ecosystem spanning paints, steel, cement, real estate, and agro-processing.',
    '+91 8533 295 888',
    'corporate@singamgroups.com',
    '',
    1,
    true
  ),
  (
    'Shri. Co-Founder & Executive Director',
    'Co-Founder & Executive Director',
    'Co-Founder',
    'Singam Steels & Sai Steels & Cement',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    'With over 25 years of hands-on experience in construction materials, he leads our steel yards and cement terminals across Gangavathi, Kampli, and Hagaribommanahalli, ensuring 100% factory-certified materials and digital weighbridge accuracy.',
    '+91 8533 295 889',
    'steel@singamgroups.com',
    '',
    2,
    true
  ),
  (
    'Director – Real Estate & Land',
    'Director – Plotted Layouts & Town Planning',
    'Director',
    'Singam Developers',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    'Guiding Singam Developers, he focuses on safe, 100% clear-title residential layouts in Gangavathi with proper government approvals, wide asphalt roads, and transparent registration for families.',
    '+91 8533 295 888',
    'realty@singamgroups.com',
    '',
    3,
    true
  ),
  (
    'Director – Agro & Regional Trade',
    'Director – Rice Milling & Wholesale',
    'Director',
    'Singam Rice Corporation & SBL Tradess',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    'Spearheading Singam Rice Corporation and regional trade depots, he works closely with over 2,500 paddy farmers across the Tungabhadra basin and oversees laser Sortex milling for pure Sona Masoori rice.',
    '+91 8533 295 888',
    'rice@singamgroups.com',
    '',
    4,
    true
  )
) AS seed_leadership(full_name, designation, role_category, assigned_business, photo_url, bio, phone, email, linkedin_url, display_order, is_active)
WHERE NOT EXISTS (SELECT 1 FROM public.leadership LIMIT 1);

-- 5D. Seed 4 Initial Testimonials (only if table is empty)
INSERT INTO public.testimonials (
  author_name, author_role, location, business_tag, quote, rating, display_order, is_active
)
SELECT * FROM (VALUES
  (
    'Basavaraj K.',
    'Civil Contractor',
    'Gangavathi',
    'Singam Steels',
    'For every apartment and commercial building we construct, we trust Singam Steels. Their computerized weighbridge slips and same-day site delivery keep our work running smoothly with zero delays.',
    5,
    1,
    true
  ),
  (
    'Mahantesh & Family',
    'Homeowners',
    'Kampli',
    'Singam Steels & Colours',
    'Buying both TMT steel and Singam Colours paints from the Kampli store saved us huge transport cost. The computerized colour matching helped us pick the exact shades for our dream home.',
    5,
    2,
    true
  ),
  (
    'Dr. Suresh Reddy',
    'Residential Plot Owner',
    'Gangavathi',
    'Singam Developers',
    'Clear legal documents, wide tar roads, and smooth bank loan support made buying a residential plot through Singam Developers completely stress-free for my family.',
    5,
    3,
    true
  ),
  (
    'Veeresh Gowda',
    'Paddy Farmer & Wholesale Buyer',
    'Hagaribommanahalli',
    'Singam Rice Corporation',
    'Singam Rice Corporation always gives farmers fair prices and immediate settlement. Their laser-cleaned Sona Masoori rice quality is unmatched in the entire region.',
    5,
    4,
    true
  )
) AS seed_testimonials(author_name, author_role, location, business_tag, quote, rating, display_order, is_active)
WHERE NOT EXISTS (SELECT 1 FROM public.testimonials LIMIT 1);
