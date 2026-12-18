import React, { useState, useEffect, useCallback } from 'react';
import {
  Mail,
  Phone,
  Trash2,
  Search,
  Building2,
  Clock,
  MessageCircle,
  RefreshCw,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';

const STATUS_OPTIONS = ['New', 'Contacted', 'Closed'];

const STATUS_STYLES = {
  New: 'bg-amber-100 text-amber-900 border-amber-300',
  Contacted: 'bg-blue-100 text-blue-900 border-blue-300',
  Closed: 'bg-emerald-100 text-emerald-900 border-emerald-300',
};

export default function InquiriesInbox({ onNotify, onUnreadCountChange }) {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadInquiries = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      const list = data || [];
      setInquiries(list);
      onUnreadCountChange?.(list.filter((i) => i.status === 'New').length);
    } catch (err) {
      onNotify('error', err?.message || 'Failed to load inquiries.');
    } finally {
      setLoading(false);
    }
  }, [onNotify, onUnreadCountChange]);

  useEffect(() => {
    loadInquiries();
  }, [loadInquiries]);

  const handleStatusChange = async (id, nextStatus) => {
    if (!supabase) return;
    try {
      const { error } = await supabase
        .from('inquiries')
        .update({ status: nextStatus })
        .eq('id', id);
      if (error) throw error;
      onNotify('success', `Marked inquiry as "${nextStatus}".`);
      await loadInquiries();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to update status.');
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    try {
      const { error } = await supabase.from('inquiries').delete().eq('id', deleteTarget.id);
      if (error) throw error;
      onNotify('success', 'Inquiry deleted.');
      setDeleteTarget(null);
      await loadInquiries();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to delete inquiry.');
    }
  };

  const filtered = inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (inq.sender_name || '').toLowerCase().includes(q) ||
      (inq.phone || '').toLowerCase().includes(q) ||
      (inq.selected_business || '').toLowerCase().includes(q) ||
      (inq.message || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const newCount = inquiries.filter((i) => i.status === 'New').length;

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#D4AF37]" />
            <span>Customer Inquiries Inbox ({inquiries.length})</span>
            {newCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                {newCount} New
              </span>
            )}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Messages &amp; partnership requests submitted on the website. Call back, track status, or delete spam.
          </p>
        </div>

        <button
          onClick={loadInquiries}
          className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex items-center flex-nowrap gap-2 overflow-x-auto whitespace-nowrap pb-1 scrollbar-none">
          {['All', ...STATUS_OPTIONS].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border whitespace-nowrap transition-all ${
                statusFilter === st
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer, phone, business..."
            className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] text-base sm:text-sm pl-9 pr-4 py-2 rounded-xl outline-none"
          />
        </div>
      </div>

      {/* Inquiries List */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-32 bg-white rounded-2xl border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
          No inquiries found for this filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inq) => {
            const cleanPhone = (inq.phone || '').replace(/[^0-9]/g, '');
            const waNumber = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

            return (
              <div
                key={inq.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full border font-bold uppercase tracking-wider ${
                        STATUS_STYLES[inq.status] || STATUS_STYLES.New
                      }`}
                    >
                      {inq.status}
                    </span>
                    <h3 className="font-display font-bold text-slate-900 text-base">
                      {inq.sender_name}
                    </h3>
                    {inq.selected_business && (
                      <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                        <Building2 className="w-3 h-3 text-[#D4AF37]" />
                        {inq.selected_business}
                      </span>
                    )}
                  </div>

                  <div className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {inq.created_at
                        ? new Date(inq.created_at).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })
                        : 'Recent'}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-slate-700 bg-slate-50 border border-slate-100 rounded-xl p-3.5 leading-relaxed">
                  {inq.message}
                </p>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
                  {/* Direct Contact Links */}
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={`tel:${(inq.phone || '').replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{inq.phone}</span>
                    </a>

                    {waNumber && (
                      <a
                        href={`https://wa.me/${waNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-semibold transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    )}

                    {inq.email && (
                      <a
                        href={`mailto:${inq.email}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-slate-500" />
                        <span>{inq.email}</span>
                      </a>
                    )}
                  </div>

                  {/* Status Controls + Delete */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase mr-1">
                      Status:
                    </span>
                    {STATUS_OPTIONS.map((st) => (
                      <button
                        key={st}
                        onClick={() => handleStatusChange(inq.id, st)}
                        className={`min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-all ${
                          inq.status === st
                            ? 'bg-[#D4AF37] text-slate-900 border-[#D4AF37]'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                    <button
                      onClick={() => setDeleteTarget(inq)}
                      title="Delete spam / inquiry"
                      className="min-w-[36px] min-h-[36px] p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 ml-auto sm:ml-1 flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setDeleteTarget(null)}
          />
          <div className="relative bg-white rounded-2xl border border-slate-200 p-6 max-w-sm w-full z-10 shadow-2xl space-y-4">
            <h4 className="font-display font-bold text-lg text-slate-900">Delete Inquiry?</h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Permanently remove the inquiry from{' '}
              <strong className="text-slate-900">{deleteTarget.sender_name}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
