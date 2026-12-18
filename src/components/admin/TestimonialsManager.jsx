import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Loader2,
  X,
  MessageSquareQuote,
  Star,
  MapPin,
  Building2,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';

const EMPTY_TESTIMONIAL = {
  author_name: '',
  author_role: '',
  location: 'Gangavathi',
  business_tag: 'Singam Steels',
  quote: '',
  rating: 5,
  display_order: 0,
  is_active: true,
};

export default function TestimonialsManager({ onNotify, onDataChanged }) {
  const [items, setItems] = useState([]);
  const [businessNames, setBusinessNames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_TESTIMONIAL);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const [res, bizRes] = await Promise.all([
        supabase
          .from('testimonials')
          .select('*')
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase.from('businesses').select('name').order('display_order', { ascending: true }),
      ]);
      if (res.error) throw res.error;
      setItems(res.data || []);
      setBusinessNames((bizRes.data || []).map((b) => b.name));
    } catch (err) {
      onNotify(
        'error',
        err?.message || 'Failed to load testimonials. Make sure supabase_upgrade_v2.sql was executed.'
      );
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAdd = () => {
    const nextOrder =
      items.length > 0 ? Math.max(...items.map((t) => t.display_order || 0)) + 1 : 1;
    setEditingItem(null);
    setForm({ ...EMPTY_TESTIMONIAL, display_order: nextOrder });
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setForm({
      author_name: item.author_name || '',
      author_role: item.author_role || '',
      location: item.location || 'Gangavathi',
      business_tag: item.business_tag || 'Singam Groups',
      quote: item.quote || '',
      rating: item.rating ?? 5,
      display_order: item.display_order ?? 0,
      is_active: item.is_active ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const payload = {
        author_name: form.author_name.trim(),
        author_role: form.author_role.trim(),
        location: form.location.trim() || 'Gangavathi',
        business_tag: form.business_tag.trim() || 'Singam Groups',
        quote: form.quote.trim(),
        rating: Math.min(5, Math.max(1, Number(form.rating) || 5)),
        display_order: Number(form.display_order) || 0,
        is_active: Boolean(form.is_active),
      };

      if (editingItem) {
        const { error } = await supabase
          .from('testimonials')
          .update(payload)
          .eq('id', editingItem.id);
        if (error) throw error;
        onNotify('success', `Updated review from "${payload.author_name}".`);
      } else {
        const { error } = await supabase.from('testimonials').insert([payload]);
        if (error) throw error;
        onNotify('success', `Added review from "${payload.author_name}".`);
      }

      setModalOpen(false);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to save testimonial.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item) => {
    if (!supabase) return;
    try {
      const nextState = !item.is_active;
      const { error } = await supabase
        .from('testimonials')
        .update({ is_active: nextState })
        .eq('id', item.id);
      if (error) throw error;
      onNotify(
        'success',
        `Review by ${item.author_name} is now ${nextState ? 'visible' : 'hidden'} on website.`
      );
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Could not update visibility.');
    }
  };

  const handleReorder = async (index, direction) => {
    if (!supabase) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= items.length) return;

    const current = items[index];
    const swapWith = items[targetIdx];
    const currentOrder = current.display_order ?? index;
    const swapOrder = swapWith.display_order ?? targetIdx;
    const newCurrentOrder = swapOrder === currentOrder ? targetIdx : swapOrder;
    const newSwapOrder = swapOrder === currentOrder ? index : currentOrder;

    try {
      await Promise.all([
        supabase.from('testimonials').update({ display_order: newCurrentOrder }).eq('id', current.id),
        supabase.from('testimonials').update({ display_order: newSwapOrder }).eq('id', swapWith.id),
      ]);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to reorder reviews.');
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    try {
      const { error } = await supabase.from('testimonials').delete().eq('id', deleteTarget.id);
      if (error) throw error;
      onNotify('success', `Deleted review from "${deleteTarget.author_name}".`);
      setDeleteTarget(null);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to delete review.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <MessageSquareQuote className="w-5 h-5 text-[#D4AF37]" />
            <span>Customer &amp; Contractor Testimonials ({items.length})</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Showcase authentic feedback from builders, homeowners, plot buyers, and paddy farmers.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 bg-white rounded-2xl border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <MessageSquareQuote className="w-10 h-10 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-slate-700">No testimonials found yet.</p>
          <button
            onClick={openAdd}
            className="px-5 py-2 rounded-xl bg-[#D4AF37] text-slate-900 text-xs font-bold uppercase tracking-wider"
          >
            Add First Testimonial
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between gap-4 transition-all ${
                item.is_active ? 'border-slate-200' : 'border-slate-200 opacity-60 bg-slate-50'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {Array.from({ length: item.rating || 5 }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
                      ))}
                    </div>
                    <h3 className="font-display font-bold text-slate-900 text-base">
                      {item.author_name}
                    </h3>
                    <p className="text-xs text-amber-800 font-semibold">{item.author_role}</p>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.is_active
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {item.is_active ? 'Visible' : 'Hidden'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                  {item.business_tag && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-900 font-semibold border border-amber-200/70">
                      <Building2 className="w-3 h-3 text-[#D4AF37]" />
                      {item.business_tag}
                    </span>
                  )}
                  {item.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" />
                      {item.location}
                    </span>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleReorder(idx, -1)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:border-[#D4AF37] disabled:opacity-40"
                    title="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleReorder(idx, 1)}
                    disabled={idx === items.length - 1}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:border-[#D4AF37] disabled:opacity-40"
                    title="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleToggleActive(item)}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:border-[#D4AF37]"
                    title={item.is_active ? 'Hide on website' : 'Show on website'}
                  >
                    {item.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEdit(item)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-900 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal (Full-screen friendly on mobile, centered card on sm+) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-none sm:rounded-3xl border border-slate-200 max-w-lg w-full h-full sm:h-auto sm:max-h-[90vh] shadow-2xl overflow-hidden flex flex-col">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg">
                {editingItem ? 'Edit Testimonial' : 'Add Testimonial'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-11 h-11 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.author_name}
                    onChange={(e) => setForm((f) => ({ ...f, author_name: e.target.value }))}
                    placeholder="e.g. Basavaraj K."
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Role / Profession *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.author_role}
                    onChange={(e) => setForm((f) => ({ ...f, author_role: e.target.value }))}
                    placeholder="e.g. Civil Contractor"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City / Town
                  </label>
                  <input
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    placeholder="e.g. Gangavathi"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Related Business
                  </label>
                  <input
                    type="text"
                    list="singam-business-tags"
                    value={form.business_tag}
                    onChange={(e) => setForm((f) => ({ ...f, business_tag: e.target.value }))}
                    placeholder="e.g. Singam Steels"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                  <datalist id="singam-business-tags">
                    {businessNames.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Review Quote *
                </label>
                <textarea
                  rows="3"
                  required
                  value={form.quote}
                  onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
                  placeholder="Share their experience with Singam Groups..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Star Rating (1–5)
                  </label>
                  <select
                    value={form.rating}
                    onChange={(e) => setForm((f) => ({ ...f, rating: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                    <option value={3}>3 Stars ★★★</option>
                  </select>
                </div>

                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 sm:pt-5 cursor-pointer min-h-[40px]">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
                    className="w-4 h-4 rounded border-slate-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                  />
                  <span>Visible on public website</span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider w-full sm:w-auto"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] px-6 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 disabled:opacity-50 w-full sm:w-auto"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingItem ? 'Save Changes' : 'Add Review'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-6 space-y-4 shadow-2xl">
            <h3 className="font-display font-bold text-slate-900 text-lg">Delete Testimonial?</h3>
            <p className="text-xs text-slate-600">
              Remove the review by <strong>{deleteTarget.author_name}</strong> permanently?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold"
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
