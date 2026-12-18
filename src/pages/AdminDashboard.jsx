import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Users,
  Building2,
  Settings,
  Mail,
  LogOut,
  ExternalLink,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
  ShieldCheck,
  MessageSquareQuote,
  Menu,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useSiteData } from '../context/SiteDataContext';
import Logo from '../components/Logo';
import LeadershipManager from '../components/admin/LeadershipManager';
import BusinessesManager from '../components/admin/BusinessesManager';
import TestimonialsManager from '../components/admin/TestimonialsManager';
import SiteSettingsManager from '../components/admin/SiteSettingsManager';
import InquiriesInbox from '../components/admin/InquiriesInbox';

const TABS = [
  { id: 'leadership', label: 'Leadership Manager', shortLabel: 'Leadership', icon: Users },
  { id: 'businesses', label: 'Businesses & Branches', shortLabel: 'Businesses', icon: Building2 },
  { id: 'testimonials', label: 'Testimonials', shortLabel: 'Reviews', icon: MessageSquareQuote },
  { id: 'settings', label: 'Website Content & Settings', shortLabel: 'Site Content', icon: Settings },
  { id: 'inquiries', label: 'Customer Inquiries', shortLabel: 'Inquiries', icon: Mail },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { settings, refreshSiteData } = useSiteData();

  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('leadership');
  const [unreadInquiries, setUnreadInquiries] = useState(0);
  const [toast, setToast] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const notify = useCallback((type, message) => {
    setToast({ type, message, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const duration = toast.type === 'error' ? 10000 : 4000;
    const t = setTimeout(() => setToast(null), duration);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    if (mobileDrawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileDrawerOpen]);

  useEffect(() => {
    if (!supabase) {
      navigate('/admin/login', { replace: true });
      return;
    }

    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      if (!currentSession) {
        navigate('/admin/login', { replace: true });
      } else {
        setSession(currentSession);
        setAuthLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!nextSession) {
        navigate('/admin/login', { replace: true });
      } else {
        setSession(nextSession);
        setAuthLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Fetch initial count of New inquiries for the badge
  useEffect(() => {
    if (!supabase || !session) return;
    supabase
      .from('inquiries')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'New')
      .then(({ count }) => {
        if (typeof count === 'number') setUnreadInquiries(count);
      });
  }, [session]);

  const handleSignOut = async () => {
    if (!supabase) return;
    setMobileDrawerOpen(false);
    await supabase.auth.signOut();
    navigate('/admin/login', { replace: true });
  };

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileDrawerOpen(false);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Verifying Admin Session...
        </p>
      </div>
    );
  }

  const activeTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  const renderSidebarContent = ({ isMobile = false } = {}) => (
    <div className="flex flex-col h-full bg-[#0B1F3A] text-white">
      {/* Sidebar Header */}
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <Logo
            variant="dark"
            size="small"
            brandName={settings.brand_name}
            logoUrl={settings.logo_url}
          />
          <div className="mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-amber-300 font-bold">
            <ShieldCheck className="w-3 h-3" />
            <span>Admin CMS Portal</span>
          </div>
        </div>

        {isMobile && (
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(false)}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
            aria-label="Close admin menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold">
          Management Sections
        </div>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleSelectTab(tab.id)}
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-between gap-2 transition-all text-left ${
                isActive
                  ? 'bg-[#D4AF37] text-slate-900 shadow-md'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{tab.label}</span>
              </span>
              {tab.id === 'inquiries' && unreadInquiries > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold flex-shrink-0 ${
                    isActive ? 'bg-slate-900 text-[#D4AF37]' : 'bg-[#D4AF37] text-slate-900'
                  }`}
                >
                  {unreadInquiries}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Account & Actions */}
      <div className="p-4 border-t border-white/10 bg-[#071527] space-y-2.5">
        {session?.user?.email && (
          <div className="px-2 text-[11px] text-slate-400 truncate" title={session.user.email}>
            Signed in: <span className="text-slate-200 font-medium">{session.user.email}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-2">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileDrawerOpen(false)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>View Live Site</span>
          </Link>

          <button
            onClick={handleSignOut}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-100 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col lg:flex-row font-sans overflow-x-clip">
      {/* Fixed Left Sidebar (Laptop / Desktop lg+) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-72 lg:fixed lg:inset-y-0 lg:left-0 z-40 border-r-2 border-[#D4AF37]/70 shadow-xl">
        {renderSidebarContent({ isMobile: false })}
      </aside>

      {/* Mobile / Tablet Top App Bar (< lg) */}
      <header className="lg:hidden bg-[#0B1F3A] text-white border-b-2 border-[#D4AF37] sticky top-0 z-40 shadow-md">
        <div className="px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center flex-shrink-0"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm text-white truncate">
                {activeTabMeta.label}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] truncate">
                {settings.brand_name} • Admin CMS
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              title="View Live Site"
            >
              <ExternalLink className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden sm:inline">Live Site</span>
            </Link>
          </div>
        </div>

        {/* Quick Horizontal Scrollable Tab Bar for 1-tap switching on phone */}
        <div className="bg-[#071527] border-t border-white/10 px-3 py-2 flex items-center flex-nowrap gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[38px] whitespace-nowrap px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all flex-shrink-0 ${
                  isActive
                    ? 'bg-[#D4AF37] text-slate-900 shadow-sm'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.shortLabel}</span>
                {tab.id === 'inquiries' && unreadInquiries > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-slate-900 text-[#D4AF37]' : 'bg-[#D4AF37] text-slate-900'
                    }`}
                  >
                    {unreadInquiries}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Mobile Slide-Out Sidebar Drawer (< lg) */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 border-r-2 border-[#D4AF37]">
            {renderSidebarContent({ isMobile: true })}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
          {activeTab === 'leadership' && (
            <LeadershipManager
              onNotify={notify}
              onDataChanged={() => refreshSiteData({ silent: true })}
            />
          )}
          {activeTab === 'businesses' && (
            <BusinessesManager
              onNotify={notify}
              onDataChanged={() => refreshSiteData({ silent: true })}
            />
          )}
          {activeTab === 'testimonials' && (
            <TestimonialsManager
              onNotify={notify}
              onDataChanged={() => refreshSiteData({ silent: true })}
            />
          )}
          {activeTab === 'settings' && (
            <SiteSettingsManager
              onNotify={notify}
              onDataChanged={() => refreshSiteData({ silent: true })}
            />
          )}
          {activeTab === 'inquiries' && (
            <InquiriesInbox onNotify={notify} onUnreadCountChange={setUnreadInquiries} />
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-4 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-50 sm:max-w-sm pointer-events-none">
          <div
            className={`pointer-events-auto rounded-2xl shadow-2xl border p-4 flex items-center gap-3 ${
              toast.type === 'error'
                ? 'bg-red-50 border-red-200 text-red-900'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            )}
            <span className="text-xs sm:text-sm font-semibold flex-1">{toast.message}</span>
            <button
              onClick={() => setToast(null)}
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-slate-700"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
