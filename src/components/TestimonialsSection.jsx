import React from 'react';
import { Star, Quote, MapPin, Building2, MessageSquareQuote } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

export default function TestimonialsSection() {
  const { testimonials, loading } = useSiteData();
  const { t, kd } = useLanguage();

  if (!loading && (!testimonials || testimonials.length === 0)) {
    return null;
  }

  return (
    <section className="py-20 sm:py-24 bg-[#0B1F3A] text-white relative overflow-hidden border-t border-b border-slate-800">
      {/* Subtle Radial Gold Ambient Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold tracking-wider uppercase mb-3">
              <MessageSquareQuote className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.testimonials.badge}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {t.testimonials.heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F3D878] to-[#D4AF37]">
                {t.testimonials.headingHighlight}
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {t.testimonials.subtitle}
            </p>
          </div>
        </Reveal>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-60 rounded-2xl bg-white/5 border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="h-full bg-white/[0.06] hover:bg-white/[0.09] backdrop-blur-md border border-white/10 hover:border-[#D4AF37]/60 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 shadow-lg">
                  <div>
                    {/* Stars & Quote Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: item.rating || 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]"
                          />
                        ))}
                      </div>
                      <Quote className="w-5 h-5 text-[#D4AF37]/40" />
                    </div>

                    <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-sans">
                      &ldquo;{kd(item.quote)}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                    <div>
                      <div className="font-display font-bold text-white text-sm">
                        {kd(item.author_name)}
                      </div>
                      <div className="text-[11px] text-amber-300 font-medium">
                        {kd(item.author_role)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-300">
                      {item.business_tag && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 text-amber-200 font-semibold">
                          <Building2 className="w-2.5 h-2.5 text-[#D4AF37]" />
                          {kd(item.business_tag)}
                        </span>
                      )}
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <MapPin className="w-2.5 h-2.5 text-[#D4AF37]" />
                          {kd(item.location)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
