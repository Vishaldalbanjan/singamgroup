import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { COMPANIES, LEADERSHIP } from '../data/companies';

export const DEFAULT_HERO_SLIDES = [
  {
    headline: 'Living Better, Doing Better',
    subtext:
      'Embodies our commitment to driving growth, fostering innovation and improving lives while building strong infrastructure for future generations across Karnataka.',
    cta_text: 'OUR PURPOSE',
    cta_link: '#about',
    image_url:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85',
  },
  {
    headline: 'Building Strong, Growing Together',
    subtext:
      'From certified TMT steel rebars to long-lasting decorative paints and clear-title gated layouts, Singam Groups delivers trusted quality for every home and builder.',
    cta_text: 'EXPLORE OUR BUSINESSES',
    cta_link: '#businesses',
    image_url:
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=2000&q=85',
  },
  {
    headline: 'Colours That Roar, Beautiful Living',
    subtext:
      'Experience next-generation interior and exterior wall paints with computerized tinting in over 5,000 shades from our Gangavathi corporate headquarters.',
    cta_text: 'DISCOVER SINGAM COLOURS',
    cta_link: '#businesses',
    image_url: '/images/singam-colours-ceo.jpg',
  },
];

export const DEFAULT_SITE_SETTINGS = {
  id: 1,
  brand_name: 'Singam Groups',
  tagline: 'Build Together... Grow Together...',
  logo_url: '/images/singam-lion-logo.jpg',
  hero_headline: 'Living Better, Doing Better',
  hero_subheadline:
    'Embodies our commitment to driving growth, fostering innovation and improving lives while building strong infrastructure for future generations across Karnataka.',
  hero_bg_url:
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2000&q=85',
  hero_slides: DEFAULT_HERO_SLIDES,
  about_title: 'Built on Trust. Made for Karnataka.',
  about_description:
    'Singam Groups started right here in Karnataka with a single goal: to make it simple, honest, and affordable for people to build their dream homes and run their businesses. Across our 8 businesses and 4 regional hubs, we provide certified TMT steel, brand cement, Singam Colours paints, clear-title residential plots, and laser-cleaned Sona Masoori rice directly from local farmers.',
  stat_1_value: '8+',
  stat_1_label: 'Group Companies',
  stat_2_value: '4',
  stat_2_label: 'Regional Hubs',
  stat_3_value: '5+',
  stat_3_label: 'Industry Sectors',
  stat_4_value: '100%',
  stat_4_label: 'Quality & Trust',
  hq_address:
    'Main Commercial Road, Opposite APMC Yard, Gangavathi - 583227, Koppal District, Karnataka, India',
  primary_phone: '+91 8533 295 888',
  whatsapp_number: '+91 8533 295 889',
  official_email: 'corporate@singamgroups.com',
};

const SECTOR_MAP_FALLBACK = {
  'steel-cement': 'Steel & Cement',
  paints: 'Paints & Coatings',
  'real-estate': 'Real Estate',
  agro: 'Agro & Rice',
  trading: 'Trading',
};

export const FALLBACK_BUSINESSES = COMPANIES.map((c, idx) => ({
  id: c.id,
  name: c.name,
  location: c.location,
  sector: SECTOR_MAP_FALLBACK[c.sector] || 'Trading',
  tagline: c.tagline,
  description: c.description,
  key_offerings: c.offerings.map((o) => o.name),
  banner_image_url: c.image,
  branch_phone: '+91 8533 295 888',
  branch_address: `${c.location}, ${c.locationDistrict}`,
  map_link: `https://maps.google.com/?q=${encodeURIComponent(c.location + ' Karnataka')}`,
  display_order: idx + 1,
  is_active: true,
}));

export const FALLBACK_LEADERSHIP = LEADERSHIP.map((l, idx) => ({
  id: l.id,
  full_name: l.name,
  designation: l.role,
  role_category: idx === 0 ? 'Founder' : idx === 1 ? 'Co-Founder' : 'Director',
  assigned_business: l.focus?.[0] || 'Singam Groups',
  photo_url: l.image,
  bio: l.bio,
  phone: '+91 8533 295 888',
  email: 'corporate@singamgroups.com',
  linkedin_url: '',
  display_order: idx + 1,
  is_active: true,
}));

export const FALLBACK_TESTIMONIALS = [
  {
    id: 't1',
    author_name: 'Basavaraj K.',
    author_role: 'Civil Contractor',
    location: 'Gangavathi',
    business_tag: 'Singam Steels',
    quote:
      'For every apartment and commercial building we construct, we trust Singam Steels. Their computerized weighbridge slips and same-day site delivery keep our work running smoothly with zero delays.',
    rating: 5,
    display_order: 1,
    is_active: true,
  },
  {
    id: 't2',
    author_name: 'Mahantesh & Family',
    author_role: 'Homeowners',
    location: 'Kampli',
    business_tag: 'Singam Steels & Colours',
    quote:
      'Buying both TMT steel and Singam Colours paints from the Kampli store saved us huge transport cost. The computerized colour matching helped us pick the exact shades for our dream home.',
    rating: 5,
    display_order: 2,
    is_active: true,
  },
  {
    id: 't3',
    author_name: 'Dr. Suresh Reddy',
    author_role: 'Residential Plot Owner',
    location: 'Gangavathi',
    business_tag: 'Singam Developers',
    quote:
      'Clear legal documents, wide tar roads, and smooth bank loan support made buying a residential plot through Singam Developers completely stress-free for my family.',
    rating: 5,
    display_order: 3,
    is_active: true,
  },
  {
    id: 't4',
    author_name: 'Veeresh Gowda',
    author_role: 'Paddy Farmer & Wholesale Buyer',
    location: 'Hagaribommanahalli',
    business_tag: 'Singam Rice Corporation',
    quote:
      'Singam Rice Corporation always gives farmers fair prices and immediate settlement. Their laser-cleaned Sona Masoori rice quality is unmatched in the entire region.',
    rating: 5,
    display_order: 4,
    is_active: true,
  },
];

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [businesses, setBusinesses] = useState(FALLBACK_BUSINESSES);
  const [leadership, setLeadership] = useState(FALLBACK_LEADERSHIP);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [usingFallback, setUsingFallback] = useState(!isSupabaseConfigured);
  const [error, setError] = useState(null);

  const fetchSiteData = useCallback(async ({ silent = false } = {}) => {
    if (!supabase) {
      setLoading(false);
      setUsingFallback(true);
      return;
    }

    if (!silent) setLoading(true);
    setError(null);

    try {
      const [settingsRes, businessesRes, leadershipRes, testimonialsRes] = await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase
          .from('businesses')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('leadership')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('testimonials')
          .select('*')
          .eq('is_active', true)
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true }),
      ]);

      if (settingsRes.error && businessesRes.error && leadershipRes.error) {
        throw settingsRes.error;
      }

      if (settingsRes.data) {
        const slides =
          Array.isArray(settingsRes.data.hero_slides) && settingsRes.data.hero_slides.length > 0
            ? settingsRes.data.hero_slides
            : [
                {
                  headline: settingsRes.data.hero_headline || DEFAULT_SITE_SETTINGS.hero_headline,
                  subtext:
                    settingsRes.data.hero_subheadline || DEFAULT_SITE_SETTINGS.hero_subheadline,
                  cta_text: 'OUR PURPOSE',
                  cta_link: '#about',
                  image_url: settingsRes.data.hero_bg_url || DEFAULT_SITE_SETTINGS.hero_bg_url,
                },
                ...DEFAULT_HERO_SLIDES.slice(1),
              ];

        setSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...settingsRes.data,
          hero_slides: slides,
        });
      }

      if (businessesRes.data && !businessesRes.error) {
        setBusinesses(businessesRes.data);
      }
      if (leadershipRes.data && !leadershipRes.error) {
        setLeadership(leadershipRes.data);
      }
      if (testimonialsRes.data && !testimonialsRes.error && testimonialsRes.data.length > 0) {
        setTestimonials(testimonialsRes.data);
      }

      setUsingFallback(false);
    } catch (err) {
      console.warn('Supabase fetch failed, using fallback data:', err?.message || err);
      setError(err?.message || 'Unable to fetch live data');
      setUsingFallback(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSiteData();

    if (!supabase) return;

    const channel = supabase
      .channel('singam-public-live-sync')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'site_settings' },
        () => fetchSiteData({ silent: true })
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'businesses' },
        () => fetchSiteData({ silent: true })
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'leadership' },
        () => fetchSiteData({ silent: true })
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'testimonials' },
        () => fetchSiteData({ silent: true })
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchSiteData]);

  const submitInquiry = useCallback(async (payload) => {
    const cleanPayload = {
      sender_name: payload.sender_name?.trim(),
      phone: payload.phone?.trim(),
      email: payload.email?.trim() || null,
      selected_business: payload.selected_business?.trim() || 'General Inquiry',
      message: payload.message?.trim(),
      status: 'New',
    };

    if (!supabase) {
      return { ok: true, demo: true };
    }

    const { error: insertError } = await supabase.from('inquiries').insert([cleanPayload]);
    if (insertError) {
      throw new Error(insertError.message || 'Could not submit inquiry. Please call us directly.');
    }

    return { ok: true, demo: false };
  }, []);

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        businesses,
        leadership,
        testimonials,
        loading,
        usingFallback,
        error,
        refreshSiteData: fetchSiteData,
        submitInquiry,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
