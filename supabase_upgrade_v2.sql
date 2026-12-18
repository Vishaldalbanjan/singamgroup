-- ============================================================================
-- SINGAM GROUPS - V2 UPGRADE MIGRATION (Run this if you already ran V1 schema)
-- Adds: hero_slides column on site_settings + testimonials table & RLS + seed
-- ============================================================================

-- 1. Add hero_slides JSONB column to site_settings
ALTER TABLE public.site_settings
ADD COLUMN IF NOT EXISTS hero_slides JSONB NOT NULL DEFAULT '[]'::jsonb;

-- Seed default 3 hero slides if hero_slides is currently empty
UPDATE public.site_settings
SET hero_slides = jsonb_build_array(
  jsonb_build_object(
    'headline', COALESCE(hero_headline, 'Living Better, Doing Better'),
    'subtext', COALESCE(hero_subheadline, 'Embodies our commitment to driving growth, fostering innovation and improving lives while building strong infrastructure for future generations across Karnataka.'),
    'cta_text', 'OUR PURPOSE',
    'cta_link', '#about',
    'image_url', COALESCE(hero_bg_url, 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85')
  ),
  jsonb_build_object(
    'headline', 'Building Strong, Growing Together',
    'subtext', 'From certified TMT steel rebars to long-lasting decorative paints and clear-title gated layouts, Singam Groups delivers trusted quality for every home and builder.',
    'cta_text', 'EXPLORE OUR BUSINESSES',
    'cta_link', '#businesses',
    'image_url', 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=2000&q=85'
  ),
  jsonb_build_object(
    'headline', 'Colours That Roar, Beautiful Living',
    'subtext', 'Experience next-generation interior and exterior wall paints with computerized tinting in over 5,000 shades from our Gangavathi corporate headquarters.',
    'cta_text', 'DISCOVER SINGAM COLOURS',
    'cta_link', '#businesses',
    'image_url', '/images/singam-colours-ceo.jpg'
  )
)
WHERE id = 1 AND (hero_slides IS NULL OR jsonb_array_length(hero_slides) = 0);

-- 2. Create testimonials table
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

CREATE INDEX IF NOT EXISTS idx_testimonials_order ON public.testimonials (display_order ASC, created_at ASC);

-- Grants & RLS for testimonials
GRANT SELECT ON public.testimonials TO anon;
GRANT ALL ON public.testimonials TO authenticated;

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public read testimonials" ON public.testimonials;
DROP POLICY IF EXISTS "Admin full access testimonials" ON public.testimonials;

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

-- Realtime publication
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables
    WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'testimonials'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.testimonials;
  END IF;
END $$;

-- Seed 4 authentic regional testimonials if empty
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

-- 3. Reload PostgREST schema cache so API immediately recognizes new columns/tables
NOTIFY pgrst, 'reload schema';
