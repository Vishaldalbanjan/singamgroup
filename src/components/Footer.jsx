import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Lock,
} from 'lucide-react';
import Logo from './Logo';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';

export default function Footer({ onSelectCompany }) {
  const { settings, businesses } = useSiteData();
  const { t, kd } = useLanguage();

  const uniqueLocations = useMemo(() => {
    const map = new Map();
    businesses.forEach((b) => {
      const loc = (b.location || '').trim();
      if (!loc) return;
      if (!map.has(loc)) {
        map.set(loc, { name: loc, count: 1, sector: b.sector });
      } else {
        map.get(loc).count += 1;
      }
    });
    return Array.from(map.values());
  }, [businesses]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t-2 border-[#D4AF37] relative overflow-hidden font-sans">
      {/* Top Gold Accent Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 via-[#D4AF37] to-amber-400 opacity-90" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Column 1: Brand & Narrative */}
          <div className="lg:col-span-4 space-y-4">
            <Logo
              variant="dark"
              size="default"
              brandName={kd(settings.brand_name)}
              logoUrl={settings.logo_url}
            />

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pt-2">
              {kd(settings.brand_name)} {t.footer.narrativeSuffix}
            </p>

            <div className="pt-2">
              <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-slate-800">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#D4AF37] block font-bold">
                  {t.footer.ourPromise}
                </span>
                <p className="text-xs font-semibold text-white mt-0.5 font-display">
                  &quot;{kd(settings.tagline)}&quot;
                </p>
                <p className="text-[11px] text-slate-400 mt-1">
                  {t.footer.promiseSub}
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Group Companies */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>
                {t.footer.ourWord} {businesses.length} {t.footer.businessesHeading}
              </span>
            </h4>

            <ul className="space-y-1.5 text-xs">
              {businesses.map((company) => (
                <li key={company.id}>
                  <button
                    onClick={() => onSelectCompany && onSelectCompany(company)}
                    className="text-slate-400 hover:text-[#D4AF37] transition-colors text-left flex items-center justify-between w-full py-0.5 group gap-2"
                  >
                    <span className="group-hover:translate-x-1 transition-transform truncate">
                      {kd(company.name)}
                    </span>
                    <span className="text-[10px] text-slate-500 group-hover:text-amber-300 flex-shrink-0">
                      {kd(company.location)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Regional Hubs */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{uniqueLocations.length} {t.footer.hubsHeading}</span>
            </h4>

            <ul className="space-y-2 text-xs">
              {uniqueLocations.map((hub) => (
                <li key={hub.name} className="border-b border-slate-800 pb-1.5">
                  <span className="text-white font-medium block truncate">{kd(hub.name)}</span>
                  <span className="text-[11px] text-slate-400 block truncate">
                    {hub.count} {hub.count === 1 ? t.footer.entitySingular : t.footer.entityPlural}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Head Office & Direct Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.footer.headOffice}</span>
            </h4>

            <div className="text-xs text-slate-400 space-y-2.5">
              <p className="leading-relaxed">
                <strong className="text-white">
                  {kd(settings.brand_name)} {t.footer.corporateOfficeLabel}
                </strong>
                <br />
                {kd(settings.hq_address)}
              </p>

              <div className="pt-1 space-y-1.5">
                <a
                  href={`tel:${(settings.primary_phone || '').replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#D4AF37]" />
                  <span>{settings.primary_phone}</span>
                </a>
                <a
                  href={`mailto:${settings.official_email}`}
                  className="flex items-center gap-2 text-slate-300 hover:text-[#D4AF37] transition-colors"
                >
                  <Mail className="w-3 h-3 text-[#D4AF37]" />
                  <span>{settings.official_email}</span>
                </a>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={scrollToTop}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#D4AF37] hover:text-white uppercase tracking-wider transition-colors"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  <span>{t.footer.backToTop}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <span>
              &copy; {new Date().getFullYear()} {kd(settings.brand_name)}. {t.footer.allRights}
            </span>
            <span className="mx-2 text-slate-600">|</span>
            <span className="text-slate-400">{t.footer.trustedTag}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <a href="#about" className="hover:text-[#D4AF37] transition-colors">
              {t.footer.about}
            </a>
            <span className="text-slate-700">•</span>
            <a href="#businesses" className="hover:text-[#D4AF37] transition-colors">
              {t.footer.businesses}
            </a>
            <span className="text-slate-700">•</span>
            <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
              {t.footer.contact}
            </a>
            <span className="text-slate-700">•</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-[#D4AF37] transition-colors font-medium"
            >
              <Lock className="w-3 h-3" />
              <span>{t.footer.adminPortal}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
