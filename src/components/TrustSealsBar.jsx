import React from 'react';
import {
  ShieldCheck,
  Scale,
  FileCheck2,
  Sparkles,
  Palette,
  Truck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

const SEAL_ICONS = [ShieldCheck, Scale, FileCheck2, Sparkles, Palette, Truck];

export default function TrustSealsBar() {
  const { t } = useLanguage();

  return (
    <section className="bg-slate-50 border-b border-slate-200 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <span className="text-[11px] font-mono uppercase tracking-widest text-amber-800 font-bold">
              {t.trust.badge}
            </span>
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
              {t.trust.title}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {t.trust.items.map((item, idx) => {
              const Icon = SEAL_ICONS[idx % SEAL_ICONS.length];
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#D4AF37] p-2.5 sm:p-3.5 shadow-sm hover:shadow-md transition-all duration-200 flex items-start gap-2 sm:gap-3 group"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-700 flex-shrink-0 group-hover:bg-[#D4AF37] group-hover:text-slate-900 transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] sm:text-xs font-bold text-slate-900 font-display leading-tight break-words">
                      {item.title}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 leading-snug break-words">
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
