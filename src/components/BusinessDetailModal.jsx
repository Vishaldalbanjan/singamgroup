import React, { useEffect } from 'react';
import {
  X,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Layers,
  FileCheck,
  Send,
  Phone,
  ExternalLink,
} from 'lucide-react';
import { COMPANIES } from '../data/companies';
import { useLanguage } from '../context/LanguageContext';

export default function BusinessDetailModal({
  company,
  isOpen,
  onClose,
  onInquireCompany,
}) {
  const { t, kd } = useLanguage();
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !company) return null;

  // Enrich with static specs/highlights if matching one of the original entities
  const legacyMatch = COMPANIES.find(
    (c) => c.name.toLowerCase() === (company.name || '').toLowerCase()
  );

  const offerings = Array.isArray(company.key_offerings) ? company.key_offerings : [];
  const specs = legacyMatch?.specs || [];
  const highlights = legacyMatch?.highlights || ['Genuine Quality Guaranteed', 'Transparent Billing', 'Fast Local Dispatch'];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog Content */}
      <div className="relative w-full max-w-4xl bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] sm:max-h-[90vh] flex flex-col text-slate-800">
        {/* Modal Top Header Image */}
        <div className="relative h-44 sm:h-64 w-full flex-shrink-0 overflow-hidden bg-slate-100">
          <img
            src={company.banner_image_url || legacyMatch?.coverImage || '/images/singam-colours-ceo.jpg'}
            alt={company.name}
            className="w-full h-full object-cover filter brightness-[0.88]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />

          {/* Close button (44x44px touch target) */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 rounded-full bg-black/60 hover:bg-[#D4AF37] hover:text-slate-900 text-white flex items-center justify-center transition-colors border border-white/25 z-10"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Info Overlay */}
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-md bg-[#D4AF37] text-slate-900 text-[11px] font-black uppercase tracking-wider font-display shadow-sm">
                {kd(company.sector)}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-white text-[11px] font-medium border border-white/30 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#D4AF37]" />
                <span>{kd(company.location)}</span>
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight">
              {kd(company.name)}
            </h3>
            {company.tagline && (
              <p className="text-amber-300 text-xs sm:text-sm font-medium mt-1 font-sans">
                {kd(company.tagline)}
              </p>
            )}
          </div>
        </div>

        {/* Modal Body - Scrollable */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 flex-1">
          {/* Overview */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-amber-800 font-bold mb-2">
              {t.detailModal.aboutBusiness}
            </h4>
            <p className="text-slate-700 font-sans text-sm sm:text-base leading-relaxed">
              {kd(legacyMatch?.overview || company.description)}
            </p>
          </div>

          {/* Key Offerings & Products */}
          {offerings.length > 0 && (
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#D4AF37]" />
                {t.detailModal.productsServices}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {offerings.map((item, idx) => {
                  const legacyItem = legacyMatch?.offerings?.find(
                    (lo) => lo.name.toLowerCase() === String(item).toLowerCase()
                  );
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#D4AF37] transition-colors"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                        <div>
                          <h5 className="text-slate-900 text-xs sm:text-sm font-bold font-display">
                            {kd(item)}
                          </h5>
                          {legacyItem?.desc && (
                            <p className="text-[12px] text-slate-500 mt-0.5 font-sans leading-relaxed">
                              {kd(legacyItem.desc)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Branch Contact & Address */}
          {(company.branch_phone || company.branch_address || company.map_link) && (
            <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono uppercase tracking-widest text-amber-900 font-bold">
                  {t.detailModal.branchContact}
                </h4>
                {company.branch_address && (
                  <p className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span>{kd(company.branch_address)}</span>
                  </p>
                )}
                {company.branch_phone && (
                  <a
                    href={`tel:${company.branch_phone.replace(/\s+/g, '')}`}
                    className="text-xs sm:text-sm font-bold text-slate-900 hover:text-amber-800 inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#D4AF37]" />
                    <span>{company.branch_phone}</span>
                  </a>
                )}
              </div>

              {company.map_link && (
                <a
                  href={company.map_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-[#D4AF37] text-slate-800 text-xs font-bold uppercase tracking-wider shadow-sm transition-colors flex-shrink-0"
                >
                  <span>{t.detailModal.openMap}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                </a>
              )}
            </div>
          )}

          {/* Specifications / Capacity */}
          {specs.length > 0 && (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-700 font-bold mb-3 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#D4AF37]" />
                {t.detailModal.facilityCapacity}
              </h4>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {specs.map((spec, idx) => (
                  <div key={idx} className="border-l-2 border-[#D4AF37] pl-3">
                    <span className="text-[11px] text-slate-500 block font-sans">
                      {kd(spec.label)}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-900 block mt-0.5 font-display">
                      {kd(spec.val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Assurances */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-500 font-semibold mr-1">
              {t.detailModal.guaranteedBy}
            </span>
            {highlights.map((h, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{kd(h)}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="text-xs text-slate-600 text-center sm:text-left">
            <span>{t.detailModal.locationHub} </span>
            <strong className="text-slate-900 font-semibold">{kd(company.location)}</strong>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider transition-colors w-full sm:w-auto"
            >
              {t.detailModal.close}
            </button>

            <button
              onClick={() => onInquireCompany(company)}
              className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-gold-glow transition-all w-full sm:w-auto"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.detailModal.inquireBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
