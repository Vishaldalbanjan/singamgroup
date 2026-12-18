import React from 'react';
import {
  ShieldCheck,
  Target,
  Users,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { CORPORATE_VALUES } from '../data/companies';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

const valueIcons = {
  Shield: ShieldCheck,
  Target: Target,
  Users: Users,
  TrendingUp: TrendingUp,
};

export default function AboutSection({ onOpenPartnerModal }) {
  const { settings, loading } = useSiteData();
  const { t, kd } = useLanguage();

  const translatedTitle = kd(settings.about_title || 'Built on Trust. Made for Karnataka.');
  const titleParts = translatedTitle.split('.');
  const firstPart = titleParts[0] ? `${titleParts[0].trim()}.` : translatedTitle;
  const secondPart = titleParts.slice(1).join('.').trim();

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 bg-white text-slate-800 overflow-hidden border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold tracking-wider uppercase mb-3">
              <Award className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.about.badge}</span>
            </div>

            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-10 w-3/4 bg-slate-200 rounded-xl" />
                <div className="h-5 w-full bg-slate-100 rounded" />
              </div>
            ) : (
              <>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {firstPart}{' '}
                  {secondPart && (
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-600 to-[#B89326]">
                      {secondPart}
                    </span>
                  )}
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  {t.about.subtitle}
                </p>
              </>
            )}
          </div>
        </Reveal>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <Reveal delay={0.06} className="lg:col-span-6 space-y-6">
            <div className="p-5 rounded-2xl bg-slate-50 border-l-4 border-[#D4AF37] border-r border-t border-b border-slate-200 shadow-sm">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-800 font-bold">
                {t.about.mottoLabel}
              </span>
              <p className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                &quot;{kd(settings.tagline)}&quot;
              </p>
              <p className="text-xs text-slate-600 mt-1 font-sans">
                {t.about.mottoSub}
              </p>
            </div>

            {loading ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-4 w-full bg-slate-200 rounded" />
                <div className="h-4 w-11/12 bg-slate-200 rounded" />
                <div className="h-4 w-4/5 bg-slate-200 rounded" />
              </div>
            ) : (
              <div className="space-y-4 text-slate-600 font-sans text-sm sm:text-base leading-relaxed">
                <p className="whitespace-pre-line">{kd(settings.about_description)}</p>
              </div>
            )}

            {/* Core Values 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              {CORPORATE_VALUES.map((val, idx) => {
                const IconComponent = valueIcons[val.icon] || ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-[#D4AF37] transition-all duration-300 hover:bg-white hover:shadow-md group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-700 mb-2.5 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-slate-900 transition-all">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 mb-1 font-display">
                      {kd(val.title)}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      {kd(val.desc)}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-xs font-bold uppercase tracking-wider">
              <a
                href="#leadership"
                className="text-[#D4AF37] hover:text-amber-800 flex items-center gap-1.5 transition-colors"
              >
                <span>{t.about.meetLeadership}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-slate-300">•</span>
              <a
                href="#locations"
                className="text-slate-500 hover:text-slate-900 transition-colors"
              >
                <span>{t.about.viewHubs}</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Visual Business Collage */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative">
              <div className="relative bg-white border border-slate-200 rounded-3xl p-3 sm:p-4 shadow-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="relative rounded-2xl overflow-hidden group aspect-[4/3] bg-slate-100 border border-slate-200 shadow-sm">
                    <img
                      src="/images/singam-colours-ceo.jpg"
                      alt="Singam Colours Official Corporate Office"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-bold">
                        {t.about.collage[0].tag}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold font-display leading-tight">
                        {t.about.collage[0].title}
                      </h4>
                    </div>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden group aspect-[4/3] bg-slate-100 border border-slate-200 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80"
                      alt="Singam Steel Stockyard"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-bold">
                        {t.about.collage[1].tag}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold font-display leading-tight">
                        {t.about.collage[1].title}
                      </h4>
                    </div>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden group aspect-[4/3] bg-slate-100 border border-slate-200 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1448630360428-65456885c650?auto=format&fit=crop&w=800&q=80"
                      alt="Singam Developers Layouts"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-bold">
                        {t.about.collage[2].tag}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold font-display leading-tight">
                        {t.about.collage[2].title}
                      </h4>
                    </div>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden group aspect-[4/3] bg-slate-100 border border-slate-200 shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80"
                      alt="Singam Rice Corporation Mill"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono text-amber-300 uppercase tracking-wider font-bold">
                        {t.about.collage[3].tag}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold font-display leading-tight">
                        {t.about.collage[3].title}
                      </h4>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 flex-shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-slate-900 text-xs sm:text-sm font-bold font-display">
                        {t.about.collageBannerTitle}
                      </h5>
                      <p className="text-xs text-slate-500 font-sans">
                        {t.about.collageBannerSub}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={onOpenPartnerModal}
                    className="w-full sm:w-auto min-h-[44px] flex-shrink-0 px-5 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider transition-all shadow-sm hover:shadow-gold-glow"
                  >
                    {t.nav.partner}
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
