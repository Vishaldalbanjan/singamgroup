import React, { useState, useEffect, useCallback } from 'react';
import {
  Save,
  Loader2,
  Settings,
  Globe,
  BarChart3,
  Phone,
  Sparkles,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Layers,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { DEFAULT_SITE_SETTINGS, DEFAULT_HERO_SLIDES } from '../../context/SiteDataContext';
import ImageUploadField from './ImageUploadField';

const EMPTY_SLIDE = {
  headline: '',
  subtext: '',
  cta_text: 'EXPLORE MORE',
  cta_link: '#businesses',
  image_url: '',
};

function normalizeSlides(data) {
  if (Array.isArray(data?.hero_slides) && data.hero_slides.length > 0) {
    return data.hero_slides.map((s) => ({
      headline: s.headline || '',
      subtext: s.subtext || '',
      cta_text: s.cta_text || 'OUR PURPOSE',
      cta_link: s.cta_link || '#about',
      image_url: s.image_url || '',
    }));
  }
  return [
    {
      headline: data?.hero_headline || DEFAULT_HERO_SLIDES[0].headline,
      subtext: data?.hero_subheadline || DEFAULT_HERO_SLIDES[0].subtext,
      cta_text: DEFAULT_HERO_SLIDES[0].cta_text,
      cta_link: DEFAULT_HERO_SLIDES[0].cta_link,
      image_url: data?.hero_bg_url || DEFAULT_HERO_SLIDES[0].image_url,
    },
    ...DEFAULT_HERO_SLIDES.slice(1).map((s) => ({ ...s })),
  ];
}

export default function SiteSettingsManager({ onNotify, onDataChanged }) {
  const [form, setForm] = useState(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('site_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();
      if (error) throw error;
      if (data) {
        setForm({
          ...DEFAULT_SITE_SETTINGS,
          ...data,
          hero_slides: normalizeSlides(data),
        });
      }
    } catch (err) {
      onNotify('error', err?.message || 'Failed to load site settings.');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const slides = Array.isArray(form.hero_slides) && form.hero_slides.length > 0
    ? form.hero_slides
    : DEFAULT_HERO_SLIDES;

  const updateSlide = (index, field, value) => {
    setForm((prev) => {
      const next = [...(prev.hero_slides || DEFAULT_HERO_SLIDES)];
      next[index] = { ...next[index], [field]: value };
      return { ...prev, hero_slides: next };
    });
  };

  const addSlide = () => {
    setForm((prev) => ({
      ...prev,
      hero_slides: [...(prev.hero_slides || DEFAULT_HERO_SLIDES), { ...EMPTY_SLIDE }],
    }));
  };

  const removeSlide = (index) => {
    setForm((prev) => {
      const current = prev.hero_slides || DEFAULT_HERO_SLIDES;
      if (current.length <= 1) return prev;
      return {
        ...prev,
        hero_slides: current.filter((_, i) => i !== index),
      };
    });
  };

  const moveSlide = (index, dir) => {
    setForm((prev) => {
      const current = [...(prev.hero_slides || DEFAULT_HERO_SLIDES)];
      const target = index + dir;
      if (target < 0 || target >= current.length) return prev;
      [current[index], current[target]] = [current[target], current[index]];
      return { ...prev, hero_slides: current };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const cleanedSlides = (form.hero_slides || DEFAULT_HERO_SLIDES)
        .map((s) => ({
          headline: (s.headline || '').trim(),
          subtext: (s.subtext || '').trim(),
          cta_text: (s.cta_text || 'EXPLORE MORE').trim(),
          cta_link: (s.cta_link || '#businesses').trim(),
          image_url: (s.image_url || '').trim(),
        }))
        .filter((s) => s.headline || s.subtext || s.image_url);

      const finalSlides =
        cleanedSlides.length > 0 ? cleanedSlides : DEFAULT_HERO_SLIDES;
      const primarySlide = finalSlides[0];

      const payload = {
        id: 1,
        brand_name: form.brand_name?.trim() || 'Singam Groups',
        tagline: form.tagline?.trim() || 'Build Together... Grow Together...',
        logo_url: form.logo_url?.trim() || null,
        hero_headline: primarySlide.headline || form.hero_headline?.trim() || '',
        hero_subheadline: primarySlide.subtext || form.hero_subheadline?.trim() || '',
        hero_bg_url: primarySlide.image_url || form.hero_bg_url?.trim() || null,
        hero_slides: finalSlides,
        about_title: form.about_title?.trim() || '',
        about_description: form.about_description?.trim() || '',
        stat_1_value: form.stat_1_value?.trim() || '',
        stat_1_label: form.stat_1_label?.trim() || '',
        stat_2_value: form.stat_2_value?.trim() || '',
        stat_2_label: form.stat_2_label?.trim() || '',
        stat_3_value: form.stat_3_value?.trim() || '',
        stat_3_label: form.stat_3_label?.trim() || '',
        stat_4_value: form.stat_4_value?.trim() || '',
        stat_4_label: form.stat_4_label?.trim() || '',
        hq_address: form.hq_address?.trim() || '',
        primary_phone: form.primary_phone?.trim() || '',
        whatsapp_number: form.whatsapp_number?.trim() || '',
        official_email: form.official_email?.trim() || '',
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase.from('site_settings').upsert(payload, { onConflict: 'id' });
      if (error) {
        const msg = String(error.message || '');
        if (error.code === 'PGRST204' || msg.includes('hero_slides')) {
          const { hero_slides: _omit, ...legacyPayload } = payload;
          const { error: retryErr } = await supabase
            .from('site_settings')
            .upsert(legacyPayload, { onConflict: 'id' });
          if (retryErr) throw retryErr;

          onNotify(
            'error',
            'Main settings saved, but "hero_slides" column is missing in Supabase. Run supabase_upgrade_v2.sql in Supabase SQL Editor to save Slides 2 & 3.'
          );
          onDataChanged?.();
          return;
        }
        throw error;
      }

      onNotify('success', 'Website content & Hero slides saved to cloud!');
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to save site settings.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-44 bg-white rounded-2xl border border-slate-200 animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#D4AF37]" />
            <span>Website Content &amp; Global Settings</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Update brand identity, Hero banner, About story, key metrics, and Corporate HQ contact info.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
        </button>
      </div>

      {/* 1. Brand Identity */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">
            Brand Identity &amp; Logo
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Brand Name
            </label>
            <input
              type="text"
              required
              value={form.brand_name || ''}
              onChange={(e) => setForm((f) => ({ ...f, brand_name: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Tagline / Motto
            </label>
            <input
              type="text"
              value={form.tagline || ''}
              onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
            />
          </div>
        </div>

        <ImageUploadField
          label="Brand Logo Image"
          value={form.logo_url}
          onChange={(url) => setForm((f) => ({ ...f, logo_url: url }))}
          folder="branding"
        />
      </div>

      {/* 1B. Hero Carousel Slides Manager */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">
                Hero Carousel Slides ({slides.length})
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Promote seasonal offers, new residential layouts, or featured steel &amp; paint deals across all Hero slides.
            </p>
          </div>

          <button
            type="button"
            onClick={addSlide}
            className="px-4 py-2 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm self-start sm:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Hero Slide</span>
          </button>
        </div>

        <div className="space-y-5">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4"
            >
              <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-200/80">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0B1F3A] text-[#D4AF37] text-[11px] font-mono font-bold uppercase tracking-wider">
                    Slide 0{idx + 1}
                  </span>
                  {idx === 0 && (
                    <span className="text-[11px] font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                      Primary Landing Slide
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSlide(idx, -1)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-[#D4AF37] disabled:opacity-40"
                    title="Move slide up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === slides.length - 1}
                    onClick={() => moveSlide(idx, 1)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 hover:border-[#D4AF37] disabled:opacity-40"
                    title="Move slide down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={slides.length <= 1}
                    onClick={() => removeSlide(idx)}
                    className="p-1.5 rounded-lg bg-white border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-40"
                    title="Remove slide"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-7 space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Headline (Use a comma to split into 2 lines)
                    </label>
                    <input
                      type="text"
                      value={slide.headline || ''}
                      onChange={(e) => updateSlide(idx, 'headline', e.target.value)}
                      placeholder="e.g. Living Better, Doing Better"
                      className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Subtext Description
                    </label>
                    <textarea
                      rows="2"
                      value={slide.subtext || ''}
                      onChange={(e) => updateSlide(idx, 'subtext', e.target.value)}
                      placeholder="Short value statement or seasonal offer details..."
                      className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Button Label
                      </label>
                      <input
                        type="text"
                        value={slide.cta_text || ''}
                        onChange={(e) => updateSlide(idx, 'cta_text', e.target.value)}
                        placeholder="OUR PURPOSE"
                        className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-xs font-bold uppercase tracking-wider outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Button Target Section
                      </label>
                      <select
                        value={slide.cta_link || '#about'}
                        onChange={(e) => updateSlide(idx, 'cta_link', e.target.value)}
                        className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-xs font-semibold outline-none"
                      >
                        <option value="#about">About Us (#about)</option>
                        <option value="#businesses">Our Businesses (#businesses)</option>
                        <option value="#locations">Regional Hubs &amp; Maps (#locations)</option>
                        <option value="#leadership">Leadership (#leadership)</option>
                        <option value="#contact">Contact &amp; Quote Form (#contact)</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <ImageUploadField
                    label={`Slide 0${idx + 1} Background Image`}
                    value={slide.image_url}
                    onChange={(url) => updateSlide(idx, 'image_url', url)}
                    folder="branding"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. About Us Content */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Globe className="w-4 h-4 text-[#D4AF37]" />
          <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">
            About Us Story
          </h3>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            About Section Title
          </label>
          <input
            type="text"
            value={form.about_title || ''}
            onChange={(e) => setForm((f) => ({ ...f, about_title: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            About Narrative Description
          </label>
          <textarea
            rows="4"
            value={form.about_description || ''}
            onChange={(e) => setForm((f) => ({ ...f, about_description: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
          />
        </div>
      </div>

      {/* 3. Hero Key Metrics */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <BarChart3 className="w-4 h-4 text-[#D4AF37]" />
          <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">
            4 Key Metrics Strip
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="text-[11px] font-mono font-bold text-amber-800 uppercase">
                Metric #0{num}
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                  Value (e.g. 8+)
                </label>
                <input
                  type="text"
                  value={form[`stat_${num}_value`] || ''}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [`stat_${num}_value`]: e.target.value }))
                  }
                  className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-lg px-3 py-1.5 text-base sm:text-sm font-bold outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                  Label
                </label>
                <input
                  type="text"
                  value={form[`stat_${num}_label`] || ''}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, [`stat_${num}_label`]: e.target.value }))
                  }
                  className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-lg px-3 py-1.5 text-base sm:text-xs outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Corporate HQ Contact Info */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Phone className="w-4 h-4 text-[#D4AF37]" />
          <h3 className="font-display font-bold text-slate-900 text-sm uppercase tracking-wider">
            Corporate HQ Contact Information
          </h3>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
            HQ Address
          </label>
          <input
            type="text"
            value={form.hq_address || ''}
            onChange={(e) => setForm((f) => ({ ...f, hq_address: e.target.value }))}
            className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Primary Phone
            </label>
            <input
              type="text"
              value={form.primary_phone || ''}
              onChange={(e) => setForm((f) => ({ ...f, primary_phone: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              WhatsApp Number
            </label>
            <input
              type="text"
              value={form.whatsapp_number || ''}
              onChange={(e) => setForm((f) => ({ ...f, whatsapp_number: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Official Email
            </label>
            <input
              type="email"
              value={form.official_email || ''}
              onChange={(e) => setForm((f) => ({ ...f, official_email: e.target.value }))}
              className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Save Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-md disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{saving ? 'Saving to Cloud...' : 'Save Website Settings'}</span>
        </button>
      </div>
    </form>
  );
}
