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
  Building2,
  Search,
  MapPin,
  Phone,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import ImageUploadField from './ImageUploadField';

const SECTORS = [
  'Steel & Cement',
  'Paints & Coatings',
  'Real Estate',
  'Agro & Rice',
  'Trading',
];

const EMPTY_BUSINESS = {
  name: '',
  location: '',
  sector: 'Steel & Cement',
  tagline: '',
  description: '',
  key_offerings: [],
  banner_image_url: '',
  branch_phone: '',
  branch_address: '',
  map_link: '',
  display_order: 0,
  is_active: true,
};

export default function BusinessesManager({ onNotify, onDataChanged }) {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filterSector, setFilterSector] = useState('All');
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_BUSINESS);
  const [newOffering, setNewOffering] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('businesses')
        .select('*')
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: true });
      if (error) throw error;
      setBusinesses(data || []);
    } catch (err) {
      onNotify('error', err?.message || 'Failed to load businesses.');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAdd = () => {
    const nextOrder =
      businesses.length > 0 ? Math.max(...businesses.map((b) => b.display_order || 0)) + 1 : 1;
    setEditingItem(null);
    setForm({ ...EMPTY_BUSINESS, display_order: nextOrder });
    setNewOffering('');
    setModalOpen(true);
  };

  const openEdit = (biz) => {
    setEditingItem(biz);
    setForm({
      name: biz.name || '',
      location: biz.location || '',
      sector: biz.sector || 'Steel & Cement',
      tagline: biz.tagline || '',
      description: biz.description || '',
      key_offerings: Array.isArray(biz.key_offerings) ? [...biz.key_offerings] : [],
      banner_image_url: biz.banner_image_url || '',
      branch_phone: biz.branch_phone || '',
      branch_address: biz.branch_address || '',
      map_link: biz.map_link || '',
      display_order: biz.display_order ?? 0,
      is_active: biz.is_active ?? true,
    });
    setNewOffering('');
    setModalOpen(true);
  };

  const handleAddOffering = () => {
    const trimmed = newOffering.trim();
    if (!trimmed) return;
    setForm((f) => ({ ...f, key_offerings: [...f.key_offerings, trimmed] }));
    setNewOffering('');
  };

  const handleRemoveOffering = (idx) => {
    setForm((f) => ({
      ...f,
      key_offerings: f.key_offerings.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);

    try {
      const pendingOfferings = newOffering.trim()
        ? [...form.key_offerings, newOffering.trim()]
        : form.key_offerings;

      const payload = {
        name: form.name.trim(),
        location: form.location.trim(),
        sector: form.sector,
        tagline: form.tagline.trim() || null,
        description: form.description.trim() || null,
        key_offerings: pendingOfferings.filter(Boolean),
        banner_image_url: form.banner_image_url.trim() || null,
        branch_phone: form.branch_phone.trim() || null,
        branch_address: form.branch_address.trim() || null,
        map_link: form.map_link.trim() || null,
        display_order: Number(form.display_order) || 0,
        is_active: Boolean(form.is_active),
      };

      if (editingItem) {
        const { error } = await supabase.from('businesses').update(payload).eq('id', editingItem.id);
        if (error) throw error;
        onNotify('success', `Updated "${payload.name}" successfully.`);
      } else {
        const { error } = await supabase.from('businesses').insert([payload]);
        if (error) throw error;
        onNotify('success', `Added "${payload.name}" to Singam Groups.`);
      }

      setModalOpen(false);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to save business.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (biz) => {
    if (!supabase) return;
    try {
      const nextState = !biz.is_active;
      const { error } = await supabase
        .from('businesses')
        .update({ is_active: nextState })
        .eq('id', biz.id);
      if (error) throw error;
      onNotify('success', `${biz.name} is now ${nextState ? 'visible' : 'hidden'} on website.`);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Could not update visibility.');
    }
  };

  const handleReorder = async (index, direction) => {
    if (!supabase) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= businesses.length) return;

    const current = businesses[index];
    const swapWith = businesses[targetIdx];

    const currentOrder = current.display_order ?? index;
    const swapOrder = swapWith.display_order ?? targetIdx;
    const newCurrentOrder = swapOrder === currentOrder ? targetIdx : swapOrder;
    const newSwapOrder = swapOrder === currentOrder ? index : currentOrder;

    try {
      await Promise.all([
        supabase.from('businesses').update({ display_order: newCurrentOrder }).eq('id', current.id),
        supabase.from('businesses').update({ display_order: newSwapOrder }).eq('id', swapWith.id),
      ]);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to reorder businesses.');
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    try {
      const { error } = await supabase.from('businesses').delete().eq('id', deleteTarget.id);
      if (error) throw error;
      onNotify('success', `Deleted "${deleteTarget.name}".`);
      setDeleteTarget(null);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to delete business.');
    }
  };

  const filtered = businesses.filter((b) => {
    const matchesSector = filterSector === 'All' || b.sector === filterSector;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (b.name || '').toLowerCase().includes(q) ||
      (b.location || '').toLowerCase().includes(q) ||
      (b.tagline || '').toLowerCase().includes(q);
    return matchesSector && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#D4AF37]" />
            <span>Businesses &amp; Branches ({businesses.length})</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Add new companies or branches, edit offerings, update phone numbers, upload banners, or hide entries.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Business</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <div className="flex items-center flex-nowrap gap-2 overflow-x-auto whitespace-nowrap pb-1 scrollbar-none">
          {['All', ...SECTORS].map((sec) => (
            <button
              key={sec}
              onClick={() => setFilterSector(sec)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border whitespace-nowrap transition-all ${
                filterSector === sec
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company or city..."
            className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] text-base sm:text-sm pl-9 pr-4 py-2 rounded-xl outline-none"
          />
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-44 bg-white rounded-2xl border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
          No businesses match your filter. Click &quot;Add Business&quot; to add one.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((biz) => {
            const globalIndex = businesses.findIndex((b) => b.id === biz.id);
            return (
              <div
                key={biz.id}
                className={`bg-white rounded-2xl border p-4 flex flex-col sm:flex-row gap-4 shadow-sm transition-all ${
                  biz.is_active ? 'border-slate-200' : 'border-slate-200 opacity-65 bg-slate-50'
                }`}
              >
                <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
                  <img
                    src={biz.banner_image_url || '/images/singam-colours-ceo.jpg'}
                    alt={biz.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#D4AF37]/25 text-amber-900 font-bold uppercase tracking-wider">
                        {biz.sector}
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold inline-flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5 text-[#D4AF37]" />
                        {biz.location}
                      </span>
                      {!biz.is_active && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold uppercase">
                          Hidden
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400 font-mono ml-auto">
                        #{biz.display_order}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-slate-900 text-base truncate">
                      {biz.name}
                    </h3>
                    {biz.tagline && (
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{biz.tagline}</p>
                    )}
                    {biz.branch_phone && (
                      <p className="text-[11px] text-slate-600 flex items-center gap-1 mt-1">
                        <Phone className="w-3 h-3 text-[#D4AF37]" />
                        <span>{biz.branch_phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-3 pt-2.5 border-t border-slate-100">
                    <button
                      onClick={() => handleReorder(globalIndex, -1)}
                      disabled={globalIndex <= 0}
                      title="Move up"
                      className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 text-slate-600"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleReorder(globalIndex, 1)}
                      disabled={globalIndex === businesses.length - 1}
                      title="Move down"
                      className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 text-slate-600"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleToggleActive(biz)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold inline-flex items-center gap-1"
                    >
                      {biz.is_active ? (
                        <>
                          <EyeOff className="w-3 h-3" />
                          <span>Hide</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3 h-3 text-emerald-600" />
                          <span>Show</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => openEdit(biz)}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold inline-flex items-center gap-1 ml-auto"
                    >
                      <Pencil className="w-3 h-3 text-[#D4AF37]" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setDeleteTarget(biz)}
                      className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600"
                      title="Delete business"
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

      {/* Add/Edit Modal (Full-screen friendly on mobile, centered card on sm+) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 overflow-y-auto">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          />
          <div className="relative w-full h-full sm:h-auto max-w-3xl bg-white rounded-none sm:rounded-3xl border border-slate-200 shadow-2xl z-10 sm:max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg truncate pr-2">
                {editingItem ? `Edit ${editingItem.name}` : 'Add New Group Business'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-11 h-11 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-700 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
              <ImageUploadField
                label="Banner Image"
                value={form.banner_image_url}
                onChange={(url) => setForm((f) => ({ ...f, banner_image_url: url }))}
                folder="businesses"
              />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Singam Steels"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City / Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                    placeholder="e.g. Gangavathi"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Sector *
                  </label>
                  <select
                    value={form.sector}
                    onChange={(e) => setForm((f) => ({ ...f, sector: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  >
                    {SECTORS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm((f) => ({ ...f, tagline: e.target.value }))}
                  placeholder="Short punchy tagline..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="What products and services this business offers..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                />
              </div>

              {/* Key Offerings Dynamic List */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Key Offerings / Products
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={newOffering}
                    onChange={(e) => setNewOffering(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddOffering();
                      }
                    }}
                    placeholder="Add product or service (press Enter or click Add)"
                    className="flex-1 bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddOffering}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Add
                  </button>
                </div>
                {form.key_offerings.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {form.key_offerings.map((item, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium"
                      >
                        <span>{item}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveOffering(idx)}
                          className="text-amber-700 hover:text-red-600"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Branch Phone
                  </label>
                  <input
                    type="text"
                    value={form.branch_phone}
                    onChange={(e) => setForm((f) => ({ ...f, branch_phone: e.target.value }))}
                    placeholder="+91 8533 295 888"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Google Maps Link
                  </label>
                  <input
                    type="url"
                    value={form.map_link}
                    onChange={(e) => setForm((f) => ({ ...f, map_link: e.target.value }))}
                    placeholder="https://maps.google.com/?q=..."
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Branch Address
                </label>
                <input
                  type="text"
                  value={form.branch_address}
                  onChange={(e) => setForm((f) => ({ ...f, branch_address: e.target.value }))}
                  placeholder="Full branch address..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={form.display_order}
                    onChange={(e) => setForm((f) => ({ ...f, display_order: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>

                <label className="flex items-center gap-2.5 sm:pt-5 cursor-pointer select-none min-h-[40px]">
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
                    className="w-4 h-4 accent-[#D4AF37]"
                  />
                  <span className="text-xs font-bold text-slate-800">
                    Visible on public website
                  </span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold uppercase tracking-wider w-full sm:w-auto"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 w-full sm:w-auto"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingItem ? 'Save Changes' : 'Create Business'}</span>
                </button>
              </div>
            </form>
          </div>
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
            <h4 className="font-display font-bold text-lg text-slate-900">Delete Business?</h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Are you sure you want to permanently remove{' '}
              <strong className="text-slate-900">{deleteTarget.name}</strong>?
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
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
