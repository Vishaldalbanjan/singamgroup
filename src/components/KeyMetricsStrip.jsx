import React from 'react';
import { Building2, MapPin, Users, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { GROUP_METRICS } from '../data/companies';

const iconMap = {
  Building2: Building2,
  MapPin: MapPin,
  Users: Users,
  ShieldCheck: ShieldCheck
};

export default function KeyMetricsStrip() {
  return (
    <div className="relative z-20 -mt-10 sm:-mt-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl shadow-xl overflow-hidden">
        {/* Subtle top gold accent line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-200 via-[#D4AF37] to-amber-200" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {GROUP_METRICS.map((metric, idx) => {
            const Icon = iconMap[metric.icon] || Building2;
            return (
              <div 
                key={idx} 
                className="group p-6 sm:p-7 transition-all duration-300 hover:bg-slate-50 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-700 group-hover:scale-110 group-hover:bg-[#D4AF37] group-hover:text-slate-900 transition-all duration-300 shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 font-bold">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-1.5 mb-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight group-hover:text-[#D4AF37] transition-colors">
                      {metric.value}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wide mb-1 font-display">
                    {metric.label}
                  </h4>

                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    {metric.subtext}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-amber-800 font-medium">
                  <span>Singam Quality Guarantee</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#D4AF37]" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
