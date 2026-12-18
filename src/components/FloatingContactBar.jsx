import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';

export default function FloatingContactBar() {
  const { settings } = useSiteData();
  const { t } = useLanguage();

  const rawPhone = (settings.primary_phone || '+91 8533 295 888').replace(/\s+/g, '');
  const rawWa = (settings.whatsapp_number || settings.primary_phone || '918533295889').replace(
    /[^0-9]/g,
    ''
  );
  const waDigits = rawWa.length === 10 ? `91${rawWa}` : rawWa;
  const waText = encodeURIComponent(t.floating.whatsappMessage);

  return (
    <>
      {/* Desktop & Tablet Floating WhatsApp + Call Pill */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        <a
          href={`https://wa.me/${waDigits}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          title={t.floating.whatsappTooltip}
          className="group flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl border border-emerald-400/40 transition-all duration-200 hover:-translate-y-0.5"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
          </span>
          <MessageCircle className="w-5 h-5" />
          <span className="font-display font-bold text-xs uppercase tracking-wider">
            {t.floating.whatsapp}
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Quick-Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B1F3A]/95 backdrop-blur-md border-t border-[#D4AF37]/40 px-3 py-2 grid grid-cols-3 gap-2 shadow-2xl">
        <a
          href={`tel:${rawPhone}`}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 text-white text-xs font-bold uppercase tracking-wider"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>{t.floating.callNow}</span>
        </a>

        <a
          href={`https://wa.me/${waDigits}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{t.floating.whatsapp}</span>
        </a>

        <a
          href="#contact"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-wider"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>{t.floating.getQuote}</span>
        </a>
      </div>
    </>
  );
}
