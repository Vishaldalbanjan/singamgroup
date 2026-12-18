import React, { useState, useEffect, useRef } from 'react';
import {
  Building2,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Search,
  Languages,
} from 'lucide-react';
import Logo from './Logo';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ onOpenPartnerModal, onSelectCompany }) {
  const { settings, businesses, loading } = useSiteData();
  const { lang, setLang, t, kd } = useLanguage();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const megaMenuTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileMenuOpen]);

  const handleMouseEnter = () => {
    if (megaMenuTimeout.current) clearTimeout(megaMenuTimeout.current);
    setMegaMenuOpen(true);
  };

  const handleMouseLeave = () => {
    megaMenuTimeout.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 200);
  };

  const handleBusinessClick = (company) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    if (onSelectCompany) {
      onSelectCompany(company);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Floating White Pill Navbar + Separate EN | ಕನ್ನಡ Pill on the Right */}
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 pt-3 sm:pt-5">
        <div className="flex items-center gap-1.5 sm:gap-3.5">
          <nav
            className={`flex-1 min-w-0 bg-white/95 backdrop-blur-md rounded-full shadow-lg border border-slate-200/90 px-3 sm:px-5 lg:px-6 py-1.5 sm:py-2 flex items-center justify-between transition-all duration-300 ${
              scrolled ? 'shadow-xl ring-1 ring-slate-900/5' : ''
            }`}
          >
            {/* Royal Logo on Left */}
            <a
              href="#"
              className="flex-shrink-0 mr-2 lg:mr-4 min-h-[44px] flex items-center"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Logo
                variant="light"
                size="default"
                brandName={kd(settings.brand_name)}
                logoUrl={settings.logo_url}
              />
            </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-7">
            <a
              href="#about"
              className="text-xs font-bold text-slate-800 hover:text-[#D4AF37] transition-colors tracking-wider uppercase py-2 whitespace-nowrap"
            >
              {t.nav.about}
            </a>

            {/* Businesses Mega-Menu */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                className="flex items-center gap-1 text-xs font-bold text-slate-800 hover:text-[#D4AF37] transition-colors tracking-wider uppercase py-2 whitespace-nowrap"
              >
                <span>{t.nav.businesses}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-[#D4AF37] transition-transform duration-200 ${
                    megaMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Mega-Dropdown Menu */}
              {megaMenuOpen && (
                <div
                  className="absolute top-full -left-24 w-[780px] bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 mt-3 z-50"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-slate-100">
                    <div>
                      <h4 className="text-slate-900 font-display font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-[#D4AF37]" />
                        {kd(settings.brand_name)} ({businesses.length}{' '}
                        {businesses.length === 1 ? t.nav.companySingular : t.nav.companyPlural})
                      </h4>
                      <p className="text-slate-500 text-[11px] mt-0.5">
                        {t.nav.megaSubtitle}
                      </p>
                    </div>
                    <a
                      href="#businesses"
                      onClick={() => setMegaMenuOpen(false)}
                      className="text-xs font-bold text-[#D4AF37] hover:text-amber-700 flex items-center gap-1 transition-colors"
                    >
                      <span>{t.nav.exploreGrid}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {loading ? (
                    <div className="grid grid-cols-2 gap-2.5">
                      {[1, 2, 3, 4].map((n) => (
                        <div key={n} className="h-16 rounded-xl bg-slate-100 animate-pulse" />
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
                      {businesses.map((company) => (
                        <div
                          key={company.id}
                          onClick={() => handleBusinessClick(company)}
                          className="group flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50/60 border border-slate-200/80 hover:border-[#D4AF37] cursor-pointer transition-all duration-200"
                        >
                          <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-slate-200 relative border border-slate-200">
                            <img
                              src={company.banner_image_url || '/images/singam-colours-ceo.jpg'}
                              alt={company.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h5 className="text-slate-900 text-xs font-bold group-hover:text-amber-800 transition-colors truncate">
                                {kd(company.name)}
                              </h5>
                              <span className="text-[10px] text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded font-medium flex-shrink-0 ml-1">
                                {kd(company.location)}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                              {kd(company.tagline || company.sector)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <a
              href="#leadership"
              className="text-xs font-bold text-slate-800 hover:text-[#D4AF37] transition-colors tracking-wider uppercase py-2 whitespace-nowrap"
            >
              {t.nav.leadership}
            </a>

            <a
              href="#locations"
              className="text-xs font-bold text-slate-800 hover:text-[#D4AF37] transition-colors tracking-wider uppercase py-2 whitespace-nowrap"
            >
              {t.nav.locations}
            </a>

            <a
              href="#contact"
              className="text-xs font-bold text-slate-800 hover:text-[#D4AF37] transition-colors tracking-wider uppercase py-2 whitespace-nowrap"
            >
              {t.nav.contact}
            </a>
          </div>

          {/* Right Action inside Navbar: Search + Partner CTA + Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <a
              href="#businesses"
              className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hidden xl:flex items-center justify-center transition-colors"
              title={t.nav.searchTitle}
            >
              <Search className="w-4 h-4 text-slate-600" />
            </a>

            <button
              onClick={onOpenPartnerModal}
              className="hidden md:flex min-h-[40px] px-4 lg:px-5 py-2 rounded-full bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/50 font-display font-bold text-[11px] lg:text-xs uppercase tracking-wider shadow-sm hover:shadow-gold-glow transition-all duration-200 items-center gap-1.5 whitespace-nowrap flex-shrink-0"
            >
              <span>{t.nav.partner}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Toggle (min 44x44 touch target) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-slate-800 hover:bg-slate-100 lg:hidden focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

          {/* Separate Floating EN | ಕನ್ನಡ Pill Beside Right Side of Navbar */}
          <div
            className="flex items-center bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-full shadow-lg p-1 flex-shrink-0"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[36px] sm:min-h-[38px] px-2 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
                lang === 'en'
                  ? 'bg-[#0B1F3A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('kn')}
              className={`min-h-[36px] sm:min-h-[38px] px-2 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all ${
                lang === 'kn'
                  ? 'bg-[#0B1F3A] text-[#D4AF37] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>
        </div>

        {/* Mobile Navigation Backdrop + Slide-Out Drawer */}
        {mobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="lg:hidden relative z-50 bg-white border border-slate-200 rounded-3xl p-5 mt-3 shadow-2xl max-h-[calc(100vh-96px)] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
                <span className="text-xs font-display font-bold uppercase tracking-wider text-slate-500">
                  {kd(settings.brand_name)}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col space-y-1">
                {/* Mobile Language Switch */}
                <div className="flex items-center justify-between pb-3 mb-1 border-b border-slate-100">
                  <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
                    <Languages className="w-4 h-4 text-[#D4AF37]" />
                    Language / ಭಾಷೆ
                  </span>
                  <div className="flex items-center bg-slate-100 border border-slate-200 rounded-full p-0.5">
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-bold ${
                        lang === 'en' ? 'bg-[#0B1F3A] text-white' : 'text-slate-600'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('kn')}
                      className={`min-h-[36px] px-3 py-1 rounded-full text-xs font-bold ${
                        lang === 'kn' ? 'bg-[#0B1F3A] text-[#D4AF37]' : 'text-slate-600'
                      }`}
                    >
                      ಕನ್ನಡ
                    </button>
                  </div>
                </div>

                <a
                  href="#about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-900 font-bold min-h-[44px] flex items-center border-b border-slate-100 text-sm"
                >
                  {t.nav.about}
                </a>

                <div className="py-2.5 border-b border-slate-100">
                  <div className="text-amber-800 font-bold text-xs uppercase tracking-wider mb-2">
                    {t.nav.ourBusinesses} ({businesses.length})
                  </div>
                  <div className="grid grid-cols-1 gap-1.5 pl-1">
                    {businesses.map((comp) => (
                      <button
                        key={comp.id}
                        onClick={() => handleBusinessClick(comp)}
                        className="text-left min-h-[40px] py-1.5 px-2 rounded-xl hover:bg-slate-50 text-slate-700 hover:text-slate-900 text-xs flex items-center justify-between gap-2"
                      >
                        <span className="font-medium truncate">{kd(comp.name)}</span>
                        <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded flex-shrink-0">
                          {kd(comp.location)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <a
                  href="#leadership"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-900 font-bold min-h-[44px] flex items-center border-b border-slate-100 text-sm"
                >
                  {t.nav.leadership}
                </a>

                <a
                  href="#locations"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-900 font-bold min-h-[44px] flex items-center border-b border-slate-100 text-sm"
                >
                  {t.nav.locations}
                </a>

                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-900 font-bold min-h-[44px] flex items-center border-b border-slate-100 text-sm"
                >
                  {t.nav.contact}
                </a>

                <div className="pt-3">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenPartnerModal();
                    }}
                    className="w-full min-h-[46px] py-3 rounded-full bg-[#0B1F3A] text-[#D4AF37] border border-[#D4AF37]/50 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>{t.nav.partner}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
