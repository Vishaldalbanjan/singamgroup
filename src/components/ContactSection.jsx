import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

export default function ContactSection({ preSelectedBusinessName }) {
  const { settings, businesses, submitInquiry } = useSiteData();
  const { t, kd } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    company: '',
    inquiryType: 'Building Materials Price Quote (Steel / Cement / Paint)',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (preSelectedBusinessName) {
      setFormData((prev) => ({ ...prev, company: preSelectedBusinessName }));
    } else if (!formData.company && businesses.length > 0) {
      setFormData((prev) => ({ ...prev, company: businesses[0].name }));
    }
  }, [preSelectedBusinessName, businesses]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const fullMessage = `[${formData.inquiryType}] ${formData.message}`;
      await submitInquiry({
        sender_name: formData.name,
        phone: formData.phone,
        email: formData.email,
        selected_business: formData.company || businesses[0]?.name || 'Singam Groups',
        message: fullMessage,
      });
      setSubmitted(true);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to send inquiry. Please try calling us directly.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappClean = (settings.whatsapp_number || '').replace(/[^0-9]/g, '');

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-white relative text-slate-800 overflow-hidden border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold tracking-wider uppercase mb-3 shadow-sm">
              <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.contact.badge}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              {t.contact.heading}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-amber-600 to-[#B89326]">
                {t.contact.headingHighlight}
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed font-sans">
              {t.contact.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Office Info & Direct Phones */}
          <Reveal delay={0.06} className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-800 font-bold">
                  {t.contact.officeBadge}
                </span>
                <h3 className="font-display text-xl font-bold text-slate-900 mt-0.5">
                  {kd(settings.brand_name)} {t.contact.corporateOfficeSuffix}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {t.contact.officeSubtitle}
                </p>
              </div>

              <div className="space-y-4 text-sm text-slate-600 font-sans">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block text-xs uppercase tracking-wider font-display">
                      {t.contact.officeAddress}
                    </strong>
                    <span className="text-xs text-slate-600 leading-relaxed block mt-0.5">
                      {kd(settings.hq_address)}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block text-xs uppercase tracking-wider font-display">
                      {t.contact.callDirectly}
                    </strong>
                    <div className="space-y-1 mt-0.5 text-xs">
                      <a
                        href={`tel:${(settings.primary_phone || '').replace(/\s+/g, '')}`}
                        className="hover:text-[#D4AF37] block font-semibold text-slate-800 transition-colors"
                      >
                        {t.contact.generalOfficeLabel} {settings.primary_phone}
                      </a>
                      {settings.whatsapp_number && (
                        <a
                          href={`https://wa.me/${whatsappClean}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-emerald-700 inline-flex items-center gap-1.5 font-semibold text-emerald-700 transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>
                            {t.contact.whatsappLabel} {settings.whatsapp_number}
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 flex-shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block text-xs uppercase tracking-wider font-display">
                      {t.contact.emailLabel}
                    </strong>
                    <div className="space-y-0.5 mt-0.5 text-xs">
                      <a
                        href={`mailto:${settings.official_email}`}
                        className="hover:text-[#D4AF37] block text-slate-700 transition-colors"
                      >
                        {settings.official_email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-slate-900 block text-xs uppercase tracking-wider font-display">
                      {t.contact.workingHours}
                    </strong>
                    <span className="text-xs text-slate-600 block mt-0.5">
                      {t.contact.hoursText}
                    </span>
                    <span className="text-[11px] text-emerald-700 font-medium block">
                      {t.contact.urgentText}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Guidance Box */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-widest text-slate-900 font-bold">
                {t.contact.quickDeptsTitle}
              </h4>
              <div className="text-xs text-slate-600 space-y-2">
                {t.contact.depts.map((dept, idx) => (
                  <div
                    key={dept.email}
                    className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 ${
                      idx < t.contact.depts.length - 1 ? 'border-b border-slate-200 pb-1.5' : ''
                    }`}
                  >
                    <span className="font-medium text-slate-800">{dept.label}</span>
                    <span className="text-slate-500 break-all">{dept.email}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Right Column: Clean Inquiry Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg">
              <div className="mb-6">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {t.contact.formTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t.contact.formSub}
                </p>
              </div>

              {submitted ? (
                <div className="py-10 px-4 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 border-2 border-emerald-500 flex items-center justify-center text-emerald-700 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-slate-900">
                    {t.contact.successTitle}
                  </h4>
                  <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                    {t.contact.successPart1}{' '}
                    <strong className="text-slate-900">{kd(formData.company)}</strong>{' '}
                    {t.contact.successPart2}{' '}
                    <strong className="text-slate-900">{formData.phone}</strong>{' '}
                    {t.contact.successPart3}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        company: businesses[0]?.name || '',
                        inquiryType: 'Building Materials Price Quote (Steel / Cement / Paint)',
                        message: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider shadow-sm"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {errorMsg && (
                    <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                        {t.contact.yourName}
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-4 py-2.5 rounded-xl outline-none transition-all placeholder-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                        {t.contact.mobileLabel}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={t.contact.mobilePlaceholder}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-4 py-2.5 rounded-xl outline-none transition-all placeholder-slate-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                        {t.contact.emailOptional}
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={t.contact.emailPlaceholder}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-4 py-2.5 rounded-xl outline-none transition-all placeholder-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                        {t.contact.selectBusiness}
                      </label>
                      <select
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full max-w-full min-w-0 bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-4 py-2.5 rounded-xl outline-none transition-all"
                      >
                        {businesses.map((comp) => (
                          <option key={comp.id} value={comp.name}>
                            {kd(comp.name)} ({kd(comp.location)})
                          </option>
                        ))}
                        <option value="General Inquiry">{t.contact.generalAllOption}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                      {t.contact.whatNeedLabel}
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full max-w-full min-w-0 bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-4 py-2.5 rounded-xl outline-none transition-all"
                    >
                      {t.contact.inquiryTypes.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                      {t.contact.detailsLabel}
                    </label>
                    <textarea
                      name="message"
                      rows="4"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={t.contact.detailsPlaceholder}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm px-4 py-2.5 rounded-xl outline-none transition-all placeholder-slate-400"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                      <span>{t.contact.privacyNote}</span>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto min-h-[46px] px-8 py-3 rounded-xl bg-[#0B1F3A] hover:bg-[#132B4F] text-[#D4AF37] border border-[#D4AF37]/40 font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-gold-glow transition-all disabled:opacity-50"
                    >
                      {loading ? (
                        <span>{t.contact.sendingBtn}</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{t.contact.submitBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
