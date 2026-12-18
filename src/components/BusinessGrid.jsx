import React, { useState, useMemo } from 'react';
import {
  Building2,
  MapPin,
  ArrowRight,
  Search,
  CheckCircle2,
  Sparkles,
  Phone,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

const SECTOR_OPTIONS = [
  'Steel & Cement',
  'Paints & Coatings',
  'Real Estate',
  'Agro & Rice',
  'Trading',
];

export default function BusinessGrid({ onSelectCompany }) {
  const { businesses, loading } = useSiteData();
  const { t, kd } = useLanguage();
  const [activeSector, setActiveSector] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const sectorsWithCounts = useMemo(() => {
    const counts = {};
    for (const s of SECTOR_OPTIONS) counts[s] = 0;
    businesses.forEach((b) => {
      if (counts[b.sector] !== undefined) {
        counts[b.sector] += 1;
      }
    });
    return [
      { id: 'all', label: `${t.businesses.allLabel} (${businesses.length})`, count: businesses.length },
      ...SECTOR_OPTIONS.map((s) => ({
        id: s,
        label: kd(s),
        count: counts[s] || 0,
      })).filter((s) => s.count > 0),
    ];
  }, [businesses, t, kd]);

  const filteredCompanies = useMemo(() => {
    return businesses.filter((comp) => {
      const matchesSector = activeSector === 'all' || comp.sector === activeSector;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesSector;

      const offerings = Array.isArray(comp.key_offerings) ? comp.key_offerings : [];
      const matchesQuery =
        (comp.name || '').toLowerCase().includes(query) ||
        (comp.location || '').toLowerCase().includes(query) ||
        (comp.sector || '').toLowerCase().includes(query) ||
        (comp.tagline || '').toLowerCase().includes(query) ||
        (comp.description || '').toLowerCase().includes(query) ||
        offerings.some((o) => String(o).toLowerCase().includes(query));

      return matchesSector && matchesQuery;
    });
  }, [businesses, activeSector, searchQuery]);

  return (
    <section
      id="businesses"
      className="py-20 sm:py-28 bg-slate-50 relative text-slate-800 border-t border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold tracking-wider uppercase mb-3 shadow-sm">
              <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.businesses.badge}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {t.businesses.headingPrefix} {businesses.length} {t.businesses.headingSuffix}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-600 to-[#B89326]">
                {t.businesses.headingHighlight}
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {t.businesses.subtitle}
            </p>
          </div>

          {/* Quick Search */}
          <div className="w-full md:w-80 relative">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={t.businesses.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm pl-10 pr-14 py-2.5 rounded-xl placeholder-slate-400 outline-none transition-all shadow-sm"
              />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 font-semibold"
                  >
                    {t.businesses.clear}
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Sector Filter Tabs */}
        <div className="flex items-center flex-nowrap gap-2 overflow-x-auto whitespace-nowrap pb-4 mb-8 scrollbar-none">
          {sectorsWithCounts.map((sector) => {
            const isActive = activeSector === sector.id;
            return (
              <button
                key={sector.id}
                onClick={() => setActiveSector(sector.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 border flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#0B1F3A] text-[#D4AF37] border-[#D4AF37] shadow-md scale-[1.02]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#D4AF37]/60 hover:text-slate-900'
                }`}
              >
                <span>{sector.label}</span>
                {sector.id !== 'all' && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-[#D4AF37] text-slate-900 font-extrabold' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {sector.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Skeleton Loaders or Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 animate-pulse"
              >
                <div className="h-48 bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-2/3 bg-slate-200 rounded" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                  <div className="h-4 w-4/5 bg-slate-100 rounded" />
                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="h-3 w-1/2 bg-slate-100 rounded" />
                    <div className="h-3 w-3/4 bg-slate-100 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredCompanies.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-700 text-base font-medium">
              {t.businesses.emptyMsg}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveSector('all');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-wider"
            >
              {t.businesses.resetFilters}
            </button>
          </div>
        ) : (
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredCompanies.map((comp) => {
                const offerings = Array.isArray(comp.key_offerings) ? comp.key_offerings : [];
                return (
                  <div
                    key={comp.id}
                    onClick={() => onSelectCompany(comp)}
                    className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200/90 hover:border-[#D4AF37] transition-all duration-300 hover:-translate-y-1.5 shadow-sm hover:shadow-corporate-hover flex flex-col justify-between cursor-pointer"
                  >
                  {/* Card Top Image */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={comp.banner_image_url || '/images/singam-colours-ceo.jpg'}
                      alt={comp.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-[#D4AF37] text-slate-900 text-[10px] font-black uppercase tracking-wider font-display shadow-sm truncate">
                        {kd(comp.sector)}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-sm text-slate-800 text-[10px] font-bold border border-slate-200 shadow-sm flex items-center gap-1 flex-shrink-0">
                        <MapPin className="w-2.5 h-2.5 text-[#D4AF37]" />
                        <span>{kd(comp.location)}</span>
                      </span>
                    </div>

                    {/* Tagline Watermark */}
                    {comp.tagline && (
                      <div className="absolute bottom-2 left-3 right-3 text-white">
                        <span className="text-[11px] font-semibold text-amber-300 truncate block">
                          {kd(comp.tagline)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-800 transition-colors tracking-tight">
                        {kd(comp.name)}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed font-sans">
                        {kd(comp.description)}
                      </p>

                      {/* Offerings list */}
                      {offerings.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                          <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
                            {t.businesses.keyOfferings}
                          </div>
                          {offerings.slice(0, 2).map((item, idx) => (
                            <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-700">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                              <span className="truncate">{kd(item)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card Bottom CTA */}
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-amber-800 group-hover:text-slate-900 uppercase tracking-wider font-display flex items-center gap-1">
                        <span>{t.businesses.viewDetails}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                      {comp.branch_phone ? (
                        <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1 truncate">
                          <Phone className="w-2.5 h-2.5 text-[#D4AF37]" />
                          {comp.branch_phone}
                        </span>
                      ) : (
                        <span className="text-[10px] text-slate-400 font-mono font-medium">
                          {kd(comp.location)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            </div>
          </Reveal>
        )}

        {/* Bottom Banner */}
        <Reveal delay={0.08}>
          <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#0B1F3A] text-white border border-[#D4AF37]/30 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-display font-bold text-base sm:text-lg">
                  {t.businesses.bannerTitle}
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm mt-0.5 font-sans">
                  {t.businesses.bannerSub}
                </p>
              </div>
            </div>

            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex-shrink-0 shadow-gold-glow hover:-translate-y-0.5 transition-all"
            >
              {t.businesses.requestQuote}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
