import React, { useState, useEffect } from 'react';
import {
  X,
  Handshake,
  CheckCircle2,
  Send,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';

export default function PartnerModal({ isOpen, onClose }) {
  const { submitInquiry } = useSiteData();
  const { t } = useLanguage();
  const [partnerData, setPartnerData] = useState({
    name: '',
    firmName: '',
    phone: '',
    email: '',
    location: '',
    category: 'Builder & Contractor Supply Credit Line',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const composedMessage = `Partnership Type: ${partnerData.category}${
        partnerData.firmName ? ` | Firm: ${partnerData.firmName}` : ''
      } | Location: ${partnerData.location}${
        partnerData.notes ? ` | Notes: ${partnerData.notes}` : ''
      }`;

      await submitInquiry({
        sender_name: partnerData.name,
        phone: partnerData.phone,
        email: partnerData.email,
        selected_business: 'Partnership Request',
        message: composedMessage,
      });

      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to submit partnership request.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrorMsg('');
    setPartnerData({
      name: '',
      firmName: '',
      phone: '',
      email: '',
      location: '',
      category: 'Builder & Contractor Supply Credit Line',
      notes: '',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col text-slate-800">
        {/* Header bar */}
        <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 flex-shrink-0">
              <Handshake className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-base sm:text-xl font-bold text-slate-900 tracking-tight truncate">
                {t.partnerModal.title}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-1">
                {t.partnerModal.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="w-11 h-11 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 overflow-y-auto flex-1">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-emerald-700 mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-xl font-bold text-slate-900">
                {t.partnerModal.successTitle}
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                {t.partnerModal.successDesc}
              </p>
              <button
                onClick={handleResetAndClose}
                className="mt-4 px-6 py-2 rounded-xl bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-wider"
              >
                {t.partnerModal.closeWindow}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">
                    {t.partnerModal.yourName}
                  </label>
                  <input
                    type="text"
                    required
                    value={partnerData.name}
                    onChange={(e) => setPartnerData({ ...partnerData, name: e.target.value })}
                    placeholder={t.partnerModal.namePlaceholder}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-3.5 py-2.5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">
                    {t.partnerModal.firmName}
                  </label>
                  <input
                    type="text"
                    value={partnerData.firmName}
                    onChange={(e) => setPartnerData({ ...partnerData, firmName: e.target.value })}
                    placeholder={t.partnerModal.firmPlaceholder}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-3.5 py-2.5 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">
                    {t.partnerModal.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={partnerData.phone}
                    onChange={(e) => setPartnerData({ ...partnerData, phone: e.target.value })}
                    placeholder={t.partnerModal.phonePlaceholder}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-3.5 py-2.5 rounded-xl outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">
                    {t.partnerModal.cityLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={partnerData.location}
                    onChange={(e) => setPartnerData({ ...partnerData, location: e.target.value })}
                    placeholder={t.partnerModal.cityPlaceholder}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-3.5 py-2.5 rounded-xl outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">
                  {t.partnerModal.typeLabel}
                </label>
                <select
                  value={partnerData.category}
                  onChange={(e) => setPartnerData({ ...partnerData, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-3.5 py-2.5 rounded-xl outline-none"
                >
                  {t.partnerModal.types.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">
                  {t.partnerModal.notesLabel}
                </label>
                <textarea
                  rows="3"
                  value={partnerData.notes}
                  onChange={(e) => setPartnerData({ ...partnerData, notes: e.target.value })}
                  placeholder={t.partnerModal.notesPlaceholder}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-3.5 py-2 rounded-xl outline-none placeholder-slate-400"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>{t.partnerModal.confidentialNote}</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-gold-glow disabled:opacity-50"
                >
                  {loading ? t.partnerModal.submitting : t.partnerModal.submitBtn}
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
