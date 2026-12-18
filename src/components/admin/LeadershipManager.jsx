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
  Users,
  Search,
  Crown,
  Building2,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import ImageUploadField from './ImageUploadField';

const ROLE_CATEGORIES = ['Founder', 'Co-Founder', 'Director', 'Manager'];

const EMPTY_LEADER = {
  full_name: '',
  designation: '',
  role_category: 'Director',
  assigned_business: 'Singam Groups',
  photo_url: '',
  bio: '',
  phone: '',
  email: '',
  linkedin_url: '',
  display_order: 0,
  is_active: true,
};

export default function LeadershipManager({ onNotify, onDataChanged }) {
  const [leaders, setLeaders] = useState([]);
  const [businessNames, setBusinessNames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_LEADER);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadData = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    try {
      const [leadersRes, businessesRes] = await Promise.all([
        supabase
          .from('leadership')
          .select('*')
          .order('display_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase.from('businesses').select('name').order('display_order', { ascending: true }),
      ]);

      if (leadersRes.error) throw leadersRes.error;
      setLeaders(leadersRes.data || []);
      setBusinessNames((businessesRes.data || []).map((b) => b.name));
    } catch (err) {
      onNotify('error', err?.message || 'Failed to load leadership profiles.');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openAdd = () => {
    const nextOrder = leaders.length > 0 ? Math.max(...leaders.map((l) => l.display_order || 0)) + 1 : 1;
    setEditingItem(null);
    setForm({ ...EMPTY_LEADER, display_order: nextOrder });
    setModalOpen(true);
  };

  const openEdit = (leader) => {
    setEditingItem(leader);
    setForm({
      full_name: leader.full_name || '',
      designation: leader.designation || '',
      role_category: leader.role_category || 'Director',
      assigned_business: leader.assigned_business || 'Singam Groups',
      photo_url: leader.photo_url || '',
      bio: leader.bio || '',
      phone: leader.phone || '',
      email: leader.email || '',
      linkedin_url: leader.linkedin_url || '',
      display_order: leader.display_order ?? 0,
      is_active: leader.is_active ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setSaving(true);
    try {
      const payload = {
        full_name: form.full_name.trim(),
        designation: form.designation.trim(),
        role_category: form.role_category,
        assigned_business: form.assigned_business.trim() || 'Singam Groups',
        photo_url: form.photo_url.trim() || null,
        bio: form.bio.trim() || null,
        phone: form.phone.trim() || null,
        email: form.email.trim() || null,
        linkedin_url: form.linkedin_url.trim() || null,
        display_order: Number(form.display_order) || 0,
        is_active: Boolean(form.is_active),
      };

      if (editingItem) {
        const { error } = await supabase.from('leadership').update(payload).eq('id', editingItem.id);
        if (error) throw error;
        onNotify('success', `Updated "${payload.full_name}" successfully.`);
      } else {
        const { error } = await supabase.from('leadership').insert([payload]);
        if (error) throw error;
        onNotify('success', `Added "${payload.full_name}" to Leadership.`);
      }

      setModalOpen(false);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to save leadership profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (leader) => {
    if (!supabase) return;
    try {
      const nextState = !leader.is_active;
      const { error } = await supabase
        .from('leadership')
        .update({ is_active: nextState })
        .eq('id', leader.id);
      if (error) throw error;
      onNotify('success', `${leader.full_name} is now ${nextState ? 'visible' : 'hidden'} on website.`);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Could not update visibility.');
    }
  };

  const handleReorder = async (index, direction) => {
    if (!supabase) return;
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= leaders.length) return;

    const current = leaders[index];
    const swapWith = leaders[targetIdx];

    const currentOrder = current.display_order ?? index;
    const swapOrder = swapWith.display_order ?? targetIdx;
    const newCurrentOrder = swapOrder === currentOrder ? targetIdx : swapOrder;
    const newSwapOrder = swapOrder === currentOrder ? index : currentOrder;

    try {
      await Promise.all([
        supabase.from('leadership').update({ display_order: newCurrentOrder }).eq('id', current.id),
        supabase.from('leadership').update({ display_order: newSwapOrder }).eq('id', swapWith.id),
      ]);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to reorder items.');
    }
  };

  const handleDelete = async () => {
    if (!supabase || !deleteTarget) return;
    try {
      const { error } = await supabase.from('leadership').delete().eq('id', deleteTarget.id);
      if (error) throw error;
      onNotify('success', `Deleted "${deleteTarget.full_name}".`);
      setDeleteTarget(null);
      await loadData();
      onDataChanged?.();
    } catch (err) {
      onNotify('error', err?.message || 'Failed to delete profile.');
    }
  };

  const filtered = leaders.filter((l) => {
    const matchesCat = filterCategory === 'All' || l.role_category === filterCategory;
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      (l.full_name || '').toLowerCase().includes(q) ||
      (l.designation || '').toLowerCase().includes(q) ||
      (l.assigned_business || '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-[#D4AF37]" />
            <span>Leadership &amp; Management ({leaders.length})</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage Founders, Co-Founders, Directors, and Branch Managers. Reorder priority or upload real photos.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Leader</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="flex items-center flex-nowrap gap-2 overflow-x-auto whitespace-nowrap pb-1 scrollbar-none">
          {['All', ...ROLE_CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider border whitespace-nowrap transition-all ${
                filterCategory === cat
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, role, branch..."
            className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] text-base sm:text-sm pl-9 pr-4 py-2 rounded-xl outline-none"
          />
        </div>
      </div>

      {/* Profiles List */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-36 bg-white rounded-2xl border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
          No leadership profiles found. Click &quot;Add Leader&quot; to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((leader) => {
            const globalIndex = leaders.findIndex((l) => l.id === leader.id);
            const isExec =
              leader.role_category === 'Founder' || leader.role_category === 'Co-Founder';

            return (
              <div
                key={leader.id}
                className={`bg-white rounded-2xl border p-4 flex gap-4 items-start shadow-sm transition-all ${
                  leader.is_active ? 'border-slate-200' : 'border-slate-200 opacity-65 bg-slate-50'
                }`}
              >
                {/* Avatar */}
                <div className="w-20 h-24 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
                  <img
                    src={leader.photo_url || '/images/singam-colours-ceo.jpg'}
                    alt={leader.full_name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider inline-flex items-center gap-1 ${
                        isExec
                          ? 'bg-[#D4AF37]/25 text-amber-900'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isExec && <Crown className="w-2.5 h-2.5 text-amber-700" />}
                      {leader.role_category}
                    </span>
                    {!leader.is_active && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold uppercase">
                        Hidden
                      </span>
                    )}
                    <span className="text-[10px] text-slate-400 font-mono ml-auto">
                      Order #{leader.display_order}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-slate-900 text-sm sm:text-base truncate">
                    {leader.full_name}
                  </h3>
                  <p className="text-xs font-semibold text-amber-700 truncate">
                    {leader.designation}
                  </p>
                  {leader.assigned_business && (
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1 truncate">
                      <Building2 className="w-3 h-3 text-[#D4AF37] flex-shrink-0" />
                      <span className="truncate">{leader.assigned_business}</span>
                    </p>
                  )}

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
                      disabled={globalIndex === leaders.length - 1}
                      title="Move down"
                      className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 text-slate-600"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleToggleActive(leader)}
                      title={leader.is_active ? 'Hide from public website' : 'Show on public website'}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-semibold inline-flex items-center gap-1"
                    >
                      {leader.is_active ? (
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
                      onClick={() => openEdit(leader)}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-semibold inline-flex items-center gap-1 ml-auto"
                    >
                      <Pencil className="w-3 h-3 text-[#D4AF37]" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => setDeleteTarget(leader)}
                      className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600"
                      title="Delete profile"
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
          <div className="relative w-full h-full sm:h-auto max-w-2xl bg-white rounded-none sm:rounded-3xl border border-slate-200 shadow-2xl z-10 sm:max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
              <h3 className="font-display font-bold text-slate-900 text-base sm:text-lg">
                {editingItem ? 'Edit Leadership Profile' : 'Add New Leader'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-11 h-11 rounded-full bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
              <ImageUploadField
                label="Profile Photo"
                value={form.photo_url}
                onChange={(url) => setForm((f) => ({ ...f, photo_url: url }))}
                folder="leadership"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
                    placeholder="e.g. Shri. Ramesh Singam"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Role Category *
                  </label>
                  <select
                    value={form.role_category}
                    onChange={(e) => setForm((f) => ({ ...f, role_category: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  >
                    {ROLE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.designation}
                    onChange={(e) => setForm((f) => ({ ...f, designation: e.target.value }))}
                    placeholder="e.g. Founder & Managing Director"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Assigned Company / Branch
                  </label>
                  <input
                    type="text"
                    list="singam-businesses-list"
                    value={form.assigned_business}
                    onChange={(e) => setForm((f) => ({ ...f, assigned_business: e.target.value }))}
                    placeholder="e.g. Singam Colours - Gangavathi"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                  <datalist id="singam-businesses-list">
                    <option value="Singam Groups" />
                    {businessNames.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Short Biography
                </label>
                <textarea
                  rows="3"
                  value={form.bio}
                  onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
                  placeholder="Experience, vision, and responsibilities..."
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+91 98450..."
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="name@singamgroups.com"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-base sm:text-sm outline-none"
                  />
                </div>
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    LinkedIn URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={form.linkedin_url}
                    onChange={(e) => setForm((f) => ({ ...f, linkedin_url: e.target.value }))}
                    placeholder="https://linkedin.com/in/..."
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
                  <span>{editingItem ? 'Save Changes' : 'Create Profile'}</span>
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
            <h4 className="font-display font-bold text-lg text-slate-900">Delete Leader Profile?</h4>
            <p className="text-xs sm:text-sm text-slate-600">
              Are you sure you want to permanently remove{' '}
              <strong className="text-slate-900">{deleteTarget.full_name}</strong>? This cannot be undone.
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
