import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSiteData, DEFAULT_HERO_SLIDES } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal, AnimatedMetricValue } from './MotionPrimitives';

function splitHeadline(headline) {
  const clean = (headline || 'Living Better, Doing Better').trim();
  if (clean.includes('\n')) {
    const [l1, ...rest] = clean.split('\n');
    return [l1.trim(), rest.join(' ').trim()];
  }
  if (clean.includes(',')) {
    const idx = clean.indexOf(',');
    return [clean.slice(0, idx).trim(), clean.slice(idx + 1).trim()];
  }
  const words = clean.split(/\s+/);
  if (words.length >= 3) {
    const mid = Math.ceil(words.length / 2);
    return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
  }
  return [clean, ''];
}

export default function Hero() {
  const { settings, businesses, loading } = useSiteData();
  const { lang, t, kd } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  const heroSlides = useMemo(() => {
    const rawSlides =
      Array.isArray(settings.hero_slides) && settings.hero_slides.length > 0
        ? settings.hero_slides
        : [
            {
              headline: settings.hero_headline || DEFAULT_HERO_SLIDES[0].headline,
              subtext: settings.hero_subheadline || DEFAULT_HERO_SLIDES[0].subtext,
              cta_text: DEFAULT_HERO_SLIDES[0].cta_text,
              cta_link: DEFAULT_HERO_SLIDES[0].cta_link,
              image_url: settings.hero_bg_url || DEFAULT_HERO_SLIDES[0].image_url,
            },
            ...DEFAULT_HERO_SLIDES.slice(1),
          ];

    return rawSlides.map((s, idx) => {
      const [line1, line2] = splitHeadline(kd(s.headline));
      return {
        headlineLine1: line1,
        headlineLine2: line2,
        subtext: kd(s.subtext || ''),
        ctaText: kd(s.cta_text) || t.hero.ourPurpose,
        ctaLink: s.cta_link || '#about',
        image: s.image_url || DEFAULT_HERO_SLIDES[0].image_url,
        alt: `${kd(settings.brand_name)} Slide ${idx + 1}`,
      };
    });
  }, [settings, t, kd]);

  useEffect(() => {
    if (activeSlide >= heroSlides.length) {
      setActiveSlide(0);
    }
  }, [heroSlides.length, activeSlide]);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const slide = heroSlides[activeSlide] || heroSlides[0];

  const metrics = [
    { value: settings.stat_1_value || '8+', label: kd(settings.stat_1_label || 'Group Companies') },
    { value: settings.stat_2_value || '4', label: kd(settings.stat_2_label || 'Regional Hubs') },
    { value: settings.stat_3_value || '5+', label: kd(settings.stat_3_label || 'Industry Sectors') },
    { value: settings.stat_4_value || '100%', label: kd(settings.stat_4_label || 'Quality & Trust') },
  ];

  return (
    <div className="relative">
      {/* 1. Full-Bleed Scenic / Industrial Hero Banner */}
      <section className="relative min-h-[80vh] sm:min-h-[85vh] lg:min-h-[90vh] flex flex-col justify-center pt-24 pb-10 sm:pt-32 sm:pb-16 overflow-hidden bg-[#061324]">
        {/* Background Visual Carousel */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((s, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                activeSlide === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              } transform transition-transform duration-[8000ms]`}
            >
              <img
                src={s.image}
                alt={s.alt}
                className="w-full h-full object-cover object-center filter brightness-[0.68] contrast-[1.05]"
              />
            </div>
          ))}

          {/* Rich Navy & Dark Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#061324]/90 via-[#0B1F3A]/55 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061324]/75 via-transparent to-transparent" />
        </div>

        {/* Hero Text Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full my-auto">
          {loading ? (
            <div className="max-w-2xl space-y-5 animate-pulse">
              <div className="h-12 sm:h-14 w-3/4 bg-white/20 rounded-2xl" />
              <div className="h-12 sm:h-14 w-1/2 bg-white/20 rounded-2xl" />
              <div className="h-20 w-full bg-white/15 rounded-xl" />
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="h-12 w-full sm:w-40 bg-white/25 rounded-full" />
                <div className="h-12 w-full sm:w-40 bg-white/15 rounded-full" />
              </div>
            </div>
          ) : (
            <div className="max-w-2xl text-white">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-amber-200 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider sm:tracking-widest mb-4 sm:mb-5 backdrop-blur-sm max-w-full leading-snug">
                <span>{kd(settings.tagline)}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-white tracking-tight leading-[1.1] sm:leading-[1.06] mb-4 sm:mb-6">
                <span className="block font-normal">{slide.headlineLine1}</span>
                {slide.headlineLine2 && (
                  <span className="block font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-amber-100 to-[#D4AF37]">
                    {slide.headlineLine2}
                  </span>
                )}
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 font-normal leading-relaxed mb-6 sm:mb-8 max-w-xl font-sans opacity-95">
                {slide.subtext}
              </p>

              {/* Unified Royal Navy & Gold Pill CTA Buttons (Full-width stacked on mobile) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <a
                  href={slide.ctaLink}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-3.5 rounded-full bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 font-display font-bold text-xs uppercase tracking-widest shadow-gold-glow hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>{slide.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#businesses"
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-[#0B1F3A]/80 hover:bg-[#0B1F3A] backdrop-blur-md text-white font-display font-bold text-xs uppercase tracking-widest border border-[#D4AF37]/45 hover:border-[#D4AF37] transition-all duration-200"
                >
                  <span>{t.hero.ourBusinesses}</span>
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Carousel Indicators + Next/Prev Arrows */}
        {heroSlides.length > 1 && (
          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full mt-auto pt-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {heroSlides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeSlide === idx
                      ? 'w-12 bg-[#D4AF37]'
                      : 'w-6 bg-white/35 hover:bg-white/70'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
                }
                className="w-9 h-9 rounded-full bg-black/40 hover:bg-[#D4AF37] text-white hover:text-slate-900 border border-white/20 flex items-center justify-center transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % heroSlides.length)}
                className="w-9 h-9 rounded-full bg-black/40 hover:bg-[#D4AF37] text-white hover:text-slate-900 border border-white/20 flex items-center justify-center transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* 2. Overview & Animated Key Statistics Section */}
      <section className="bg-white py-12 sm:py-20 lg:py-24 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <Reveal>
            <p className="text-slate-700 text-sm sm:text-lg lg:text-xl font-normal leading-relaxed mb-10 sm:mb-14 max-w-4xl mx-auto font-sans">
              {t.hero.overviewPrefix}{' '}
              <strong className="text-slate-900 font-semibold">{kd(settings.brand_name)}</strong>{' '}
              {t.hero.overviewMiddle} {businesses.length} {t.hero.overviewSuffix}{' '}
              <span className="font-semibold text-amber-700">{kd(settings.tagline)}</span>
            </p>
          </Reveal>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 mb-10 sm:mb-12 border-t border-b border-slate-100 py-8 sm:py-10">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="space-y-2 animate-pulse flex flex-col items-center">
                  <div className="h-10 w-20 bg-slate-200 rounded-lg" />
                  <div className="h-4 w-28 bg-slate-100 rounded" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-12 mb-10 sm:mb-12 border-t border-b border-slate-100 py-8 sm:py-10">
              {metrics.map((metric, idx) => (
                <div key={idx} className="px-1">
                  <div className="font-display text-3xl sm:text-5xl font-light text-[#0B1F3A] tracking-tight">
                    <AnimatedMetricValue value={metric.value} />
                  </div>
                  <div className="text-[11px] sm:text-xs uppercase tracking-wider text-slate-500 font-semibold mt-1">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Unified Royal Navy & Gold Button */}
          <div className="flex justify-center">
            <a
              href="#about"
              className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/40 font-display font-bold text-xs uppercase tracking-widest shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>
                {lang === 'kn'
                  ? `${kd(settings.brand_name)} ${t.hero.aboutGroup}`
                  : `${t.hero.aboutGroup} ${settings.brand_name?.toUpperCase()}`}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 3. Featured Industrial Business Banner */}
      <section className="relative bg-[#071324] text-white py-16 sm:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=85"
            alt="Singam Industrial Steel"
            className="w-full h-full object-cover opacity-25 filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071324] via-[#071324]/85 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden p-0.5 bg-gradient-to-tr from-[#996515] via-[#D4AF37] to-[#FFE082] shadow">
                    <img
                      src={settings.logo_url || '/images/singam-lion-logo.jpg'}
                      alt="Singam Lion"
                      className="w-full h-full object-cover scale-110"
                    />
                  </div>
                  <div className="font-display font-black tracking-tight italic text-2xl text-white">
                    {t.hero.featuredBrand}{' '}
                    <span className="text-[#D4AF37] not-italic font-bold tracking-wider text-xl">
                      {t.hero.featuredBrandSub}
                    </span>
                  </div>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-white tracking-tight leading-tight">
                  {t.hero.featuredTitle}
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl font-sans">
                  {t.hero.featuredDesc}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="#businesses"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 font-display font-bold text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    <span>{t.hero.featuredCta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#contact"
                    className="text-xs uppercase tracking-wider text-amber-300 hover:text-white font-bold transition-colors"
                  >
                    {t.hero.featuredQuote}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-start lg:justify-end">
                <div className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-md w-full max-w-sm">
                  <div className="flex items-center gap-2 mb-4 bg-black/40 p-1 rounded-xl">
                    <span className="flex-1 py-1.5 rounded-lg bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-wider text-center">
                      {t.hero.gangavathiHq}
                    </span>
                    <span className="flex-1 py-1.5 rounded-lg text-slate-300 text-xs font-semibold uppercase tracking-wider text-center">
                      {t.hero.kampliYard}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl sm:text-3xl font-display font-bold text-white">
                        Fe-550D
                      </span>
                      <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                        {t.hero.isCertified}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400">
                      {t.hero.cardDesc}
                    </p>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{t.hero.stockYardLabel}</span>
                      <span className="text-emerald-400 font-medium">{t.hero.dispatchActive}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
