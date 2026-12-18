import React, { useMemo } from 'react';
import {
  Users,
  ShieldCheck,
  Building2,
  Phone,
  Mail,
  Linkedin,
  Crown,
  Briefcase,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

function LeaderCard({ leader, isExecutive = false }) {
  const { t, kd } = useLanguage();
  return (
    <div
      className={`group bg-white rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl flex flex-col justify-between ${
        isExecutive
          ? 'border-[#D4AF37] ring-2 ring-[#D4AF37]/15'
          : 'border-slate-200/90 hover:border-[#D4AF37]'
      }`}
    >
      {/* Leader Photo (consistent 4:5 portrait aspect ratio so faces are never cropped) */}
      <div className="relative w-full overflow-hidden bg-slate-100 aspect-[4/5]">
        <img
          src={leader.photo_url || '/images/singam-colours-ceo.jpg'}
          alt={leader.full_name}
          onError={(e) => {
            e.currentTarget.src = '/images/singam-colours-ceo.jpg';
          }}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

        {/* Role Category Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm font-bold inline-flex items-center gap-1 ${
              isExecutive
                ? 'bg-[#D4AF37] text-slate-900 font-extrabold'
                : 'bg-slate-900/85 text-white backdrop-blur-sm'
            }`}
          >
            {isExecutive ? <Crown className="w-3 h-3" /> : <Briefcase className="w-3 h-3 text-[#D4AF37]" />}
            <span>{kd(leader.role_category)}</span>
          </span>
        </div>

        {/* Assigned Business Badge */}
        {leader.assigned_business && (
          <div className="absolute bottom-3 left-3 right-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-md bg-white/95 text-slate-900 font-bold shadow-sm max-w-full truncate">
              <Building2 className="w-3 h-3 text-[#D4AF37] flex-shrink-0" />
              <span className="truncate">{kd(leader.assigned_business)}</span>
            </span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between bg-white">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-amber-800 transition-colors tracking-tight">
            {kd(leader.full_name)}
          </h3>

          <div className="text-xs font-semibold text-amber-700 mt-0.5 font-display">
            {kd(leader.designation)}
          </div>

          {leader.bio && (
            <p className="text-xs text-slate-600 mt-2.5 leading-relaxed font-sans line-clamp-4">
              {kd(leader.bio)}
            </p>
          )}
        </div>

        {/* Contact links */}
        {(leader.phone || leader.email || leader.linkedin_url) && (
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
            {leader.phone && (
              <a
                href={`tel:${leader.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-800 font-medium transition-colors"
              >
                <Phone className="w-3 h-3 text-[#D4AF37]" />
                <span>{leader.phone}</span>
              </a>
            )}
            {leader.email && (
              <a
                href={`mailto:${leader.email}`}
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-800 font-medium transition-colors"
                title={leader.email}
              >
                <Mail className="w-3 h-3 text-[#D4AF37]" />
                <span>{t.leadership.emailLabel}</span>
              </a>
            )}
            {leader.linkedin_url && (
              <a
                href={leader.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-medium transition-colors"
              >
                <Linkedin className="w-3 h-3" />
                <span>{t.leadership.linkedinLabel}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LeadershipSection() {
  const { leadership, settings, loading } = useSiteData();
  const { t, kd } = useLanguage();

  const { founders, directorsAndManagers } = useMemo(() => {
    const f = leadership.filter(
      (l) => l.role_category === 'Founder' || l.role_category === 'Co-Founder'
    );
    const dm = leadership.filter(
      (l) => l.role_category !== 'Founder' && l.role_category !== 'Co-Founder'
    );
    return { founders: f, directorsAndManagers: dm };
  }, [leadership]);

  return (
    <section
      id="leadership"
      className="py-20 sm:py-28 bg-white relative text-slate-800 overflow-hidden border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold tracking-wider uppercase mb-3 shadow-sm">
              <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.leadership.badge}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {t.leadership.heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-600 to-[#B89326]">
                {t.leadership.headingHighlight}
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {kd(settings.brand_name)} {t.leadership.subtitleMiddle}
            </p>
          </div>
        </Reveal>

        {/* Loading Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="rounded-2xl border border-slate-200 overflow-hidden animate-pulse">
                <div className="h-64 bg-slate-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-2/3 bg-slate-200 rounded" />
                  <div className="h-4 w-1/2 bg-slate-100 rounded" />
                  <div className="h-12 w-full bg-slate-100 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-12 mb-14">
            {/* Group 1: Founders & Co-Founders */}
            {founders.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-display font-bold uppercase tracking-wider">
                    <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {t.leadership.foundersGroup}
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                <div
                  className={`grid gap-6 ${
                    founders.length === 1
                      ? 'grid-cols-1 max-w-md mx-auto'
                      : founders.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {founders.map((leader, idx) => (
                    <Reveal key={leader.id} delay={idx * 0.06}>
                      <LeaderCard leader={leader} isExecutive />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {/* Group 2: Directors & Branch Managers */}
            {directorsAndManagers.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-px flex-1 bg-slate-200" />
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-display font-bold uppercase tracking-wider">
                    <Briefcase className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {t.leadership.directorsGroup}
                  </span>
                  <div className="h-px flex-1 bg-slate-200" />
                </div>

                <div
                  className={`grid gap-6 ${
                    directorsAndManagers.length === 1
                      ? 'grid-cols-1 max-w-md mx-auto'
                      : directorsAndManagers.length === 2
                      ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
                      : directorsAndManagers.length === 3
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  }`}
                >
                  {directorsAndManagers.map((leader, idx) => (
                    <Reveal key={leader.id} delay={idx * 0.05}>
                      <LeaderCard leader={leader} />
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Collective Promoters' Message Banner */}
        <Reveal delay={0.08}>
          <div className="relative rounded-3xl bg-[#0B1F3A] text-white border border-[#D4AF37]/30 p-8 sm:p-10 shadow-xl overflow-hidden">
            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3">
              <div className="inline-flex items-center gap-2 text-amber-300 text-xs font-mono uppercase tracking-widest font-bold">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.leadership.promiseLabel}</span>
              </div>

              <blockquote className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight leading-relaxed italic">
                {t.leadership.promiseQuote}
              </blockquote>

              <div className="pt-2">
                <div className="text-sm font-bold text-[#D4AF37] uppercase tracking-wider font-display">
                  {t.leadership.boardLabel}
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  {kd(settings.brand_name)} • {t.leadership.boardLocation}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
