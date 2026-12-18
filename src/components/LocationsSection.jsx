import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Building2,
  Navigation,
  CheckCircle2,
  ArrowRight,
  Truck,
  Warehouse,
  Phone,
  ExternalLink,
  Map as MapIcon,
  Image as ImageIcon,
} from 'lucide-react';
import { REGIONAL_HUBS } from '../data/companies';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

export default function LocationsSection({ onSelectCompany }) {
  const { businesses, loading } = useSiteData();
  const { t, kd } = useLanguage();
  const [activeHubIndex, setActiveHubIndex] = useState(0);
  const [viewMode, setViewMode] = useState('map'); // 'map' | 'photo'

  const hubs = useMemo(() => {
    const grouped = new Map();

    businesses.forEach((b) => {
      const loc = (b.location || 'Karnataka').trim();
      const key = loc.toLowerCase();
      if (!grouped.has(key)) {
        const legacy = REGIONAL_HUBS.find(
          (h) =>
            h.name.toLowerCase() === key ||
            key.includes(h.name.toLowerCase().split(' ')[0]) ||
            h.name.toLowerCase().includes(key.split(' ')[0])
        );
        grouped.set(key, {
          id: key,
          name: loc,
          title: legacy?.title || `${loc} Regional Branch Hub`,
          badge: legacy?.badge || 'Active Regional Hub',
          district: legacy?.district || 'Karnataka, India',
          description:
            legacy?.description ||
            `Serving ${loc} and nearby communities with direct factory materials, verified quality, and timely local deliveries.`,
          image: legacy?.image || b.banner_image_url || '/images/singam-colours-ceo.jpg',
          facilities:
            legacy?.facilities ||
            'Material warehousing, quality inspection counter, and dedicated local transport fleet.',
          significance:
            legacy?.significance ||
            `Direct supply network serving builders, contractors, and families around ${loc}.`,
          companies: [],
          phone: b.branch_phone,
          address: b.branch_address,
          mapLink: b.map_link,
        });
      }
      const hub = grouped.get(key);
      hub.companies.push(b);
      if (!hub.phone && b.branch_phone) hub.phone = b.branch_phone;
      if (!hub.address && b.branch_address) hub.address = b.branch_address;
      if (!hub.mapLink && b.map_link) hub.mapLink = b.map_link;
    });

    const list = Array.from(grouped.values());
    return list.length > 0 ? list : REGIONAL_HUBS.map((h) => ({ ...h, companies: [] }));
  }, [businesses]);

  const safeIndex = activeHubIndex < hubs.length ? activeHubIndex : 0;
  const currentHub = hubs[safeIndex] || hubs[0];

  const mapQuery = encodeURIComponent(
    `${currentHub?.name || 'Gangavathi'}, Karnataka, India`
  );
  const embedMapSrc = `https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl =
    currentHub?.mapLink || `https://maps.google.com/?q=${mapQuery}`;

  return (
    <section
      id="locations"
      className="py-20 sm:py-28 bg-slate-50 relative text-slate-800 border-t border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-bold tracking-wider uppercase mb-3 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>
                {t.locations.badgePrefix} {hubs.length} {t.locations.badgeSuffix}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {t.locations.heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-600 to-[#B89326]">
                {t.locations.headingHighlight}
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {t.locations.subtitlePrefix} {hubs.map((h) => kd(h.name)).join(', ')}, {t.locations.subtitleSuffix}
            </p>
          </div>
        </Reveal>

        {loading ? (
          <div className="space-y-6 animate-pulse">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-24 bg-white rounded-2xl border border-slate-200" />
              ))}
            </div>
            <div className="h-96 bg-white rounded-3xl border border-slate-200" />
          </div>
        ) : (
          <>
            {/* Hub Selector Navigation Pills */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
              {hubs.map((hub, idx) => {
                const isSelected = safeIndex === idx;
                return (
                  <button
                    key={hub.id}
                    onClick={() => setActiveHubIndex(idx)}
                    className={`p-3 sm:p-4 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between min-w-0 ${
                      isSelected
                        ? 'bg-white border-[#D4AF37] shadow-lg ring-2 ring-[#D4AF37]/30 sm:scale-[1.02]'
                        : 'bg-white/70 border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-amber-800 font-bold">
                          {t.locations.branchLabel} 0{idx + 1}
                        </span>
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isSelected ? 'bg-[#D4AF37]' : 'bg-slate-300'
                          }`}
                        />
                      </div>
                      <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 truncate">
                        {kd(hub.name)}
                      </h3>
                    </div>

                    <div className="mt-2 text-[11px] text-slate-500 font-sans truncate">
                      {kd(hub.badge)}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Hub Showcase */}
            {currentHub && (
              <Reveal>
                <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Left: Interactive Map / Hub Photo Switcher */}
                    <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-slate-900 flex flex-col">
                      {/* View Toggle Pill */}
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center bg-slate-900/85 backdrop-blur-md p-1 rounded-full border border-white/20 shadow-lg">
                        <button
                          type="button"
                          onClick={() => setViewMode('map')}
                          className={`min-h-[34px] px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                            viewMode === 'map'
                              ? 'bg-[#D4AF37] text-slate-900'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          <MapIcon className="w-3 h-3" />
                          <span>{t.locations.liveMap}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode('photo')}
                          className={`min-h-[34px] px-3 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 transition-all ${
                            viewMode === 'photo'
                              ? 'bg-[#D4AF37] text-slate-900'
                              : 'text-white/80 hover:text-white'
                          }`}
                        >
                          <ImageIcon className="w-3 h-3" />
                          <span>{t.locations.photo}</span>
                        </button>
                      </div>

                      {viewMode === 'map' ? (
                        <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
                          <iframe
                            title={`${currentHub.name} Map`}
                            src={embedMapSrc}
                            className="w-full h-full min-h-[280px] sm:min-h-[340px] border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                          />
                          <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                            <div className="bg-slate-900/90 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 text-white shadow-xl pointer-events-auto flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <span className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] font-bold block">
                                  {kd(currentHub.badge)}
                                </span>
                                <h3 className="font-display text-base font-bold truncate">
                                  {kd(currentHub.name)}
                                </h3>
                              </div>
                              <a
                                href={directionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-[11px] font-bold flex items-center gap-1 flex-shrink-0"
                              >
                                <span>{t.locations.directionsShort}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
                          <img
                            src={currentHub.image}
                            alt={currentHub.name}
                            className="w-full h-full object-cover filter brightness-[0.9]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                          <div className="absolute bottom-6 left-6 right-6 text-white">
                            <span className="px-3 py-1 rounded-md bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-wider font-display shadow-sm">
                              {kd(currentHub.badge)}
                            </span>
                            <h3 className="font-display text-2xl sm:text-3xl font-black text-white mt-2">
                              {kd(currentHub.name)}
                            </h3>
                            <p className="text-xs text-amber-300 mt-0.5">{kd(currentHub.district)}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Right: Hub Details */}
                    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
                      <div>
                        <h4 className="font-display text-xl font-bold text-slate-900">
                          {kd(currentHub.title)}
                        </h4>
                        <p className="text-slate-600 text-sm mt-2 leading-relaxed font-sans">
                          {kd(currentHub.description)}
                        </p>
                      </div>

                      {/* Active Companies at this Hub */}
                      <div>
                        <h5 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold mb-3 flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-[#D4AF37]" />
                          {t.locations.activeBusinesses}
                        </h5>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {currentHub.companies.map((comp) => (
                            <div
                              key={comp.id}
                              onClick={() => onSelectCompany && onSelectCompany(comp)}
                              className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#D4AF37] cursor-pointer transition-all flex items-center justify-between group"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                                <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-amber-800 transition-colors font-display truncate">
                                  {kd(comp.name)}
                                </span>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#D4AF37] group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Facilities & Contact */}
                      <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                        <div className="flex items-start gap-3">
                          <Warehouse className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-bold text-slate-900 block uppercase tracking-wider font-display">
                              {t.locations.facilities}
                            </span>
                            <p className="text-xs text-slate-600 mt-0.5 font-sans">
                              {kd(currentHub.facilities)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 pt-2 border-t border-slate-200">
                          <Truck className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-bold text-slate-900 block uppercase tracking-wider font-display">
                              {t.locations.serviceArea}
                            </span>
                            <p className="text-xs text-slate-600 mt-0.5 font-sans">
                              {kd(currentHub.significance)}
                            </p>
                          </div>
                        </div>

                        {(currentHub.phone || currentHub.address) && (
                          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 text-xs">
                            {currentHub.phone && (
                              <a
                                href={`tel:${currentHub.phone.replace(/\s+/g, '')}`}
                                className="inline-flex items-center gap-1.5 font-bold text-slate-800 hover:text-amber-700"
                              >
                                <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                                <span>{currentHub.phone}</span>
                              </a>
                            )}
                            <a
                              href={directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-bold text-amber-800 hover:underline"
                            >
                              <span>{t.locations.directions}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Call to action */}
                      <div className="pt-1 flex flex-col sm:flex-row items-center gap-4">
                        <a
                          href="#contact"
                          className="w-full sm:w-auto min-h-[44px] flex items-center justify-center px-6 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider text-center transition-all shadow-sm hover:shadow-gold-glow"
                        >
                          {t.locations.contactBranch} {kd(currentHub.name)} {t.locations.branchSuffix}
                        </a>
                        <span className="text-xs text-slate-500 hidden sm:inline">
                          {t.locations.sameDayDelivery}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}

            {/* Connectivity Bar */}
            <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 shadow-sm">
              <div className="flex items-center gap-3">
                <Navigation className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>
                  <strong className="text-slate-900">{t.locations.connectedRoutes} </strong>
                  {hubs.map((h) => kd(h.name)).join(' ⇄ ')}
                </span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>
                  {t.locations.allPrefix} {hubs.length} {t.locations.hubsOpenSuffix}
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
