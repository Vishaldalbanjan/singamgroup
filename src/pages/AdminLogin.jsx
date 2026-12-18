import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
  AlertCircle,
  ShieldCheck,
  Database,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import Logo from '../components/Logo';
import { useSiteData } from '../context/SiteDataContext';

export default function AdminLogin() {
  const navigate = useNavigate();
  const { settings } = useSiteData();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!supabase) {
      setCheckingAuth(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate('/admin', { replace: true });
      } else {
        setCheckingAuth(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        navigate('/admin', { replace: true });
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    setLoading(true);
    setErrorMsg('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;
      navigate('/admin', { replace: true });
    } catch (err) {
      setErrorMsg(err?.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#061324] via-[#0B1F3A] to-[#132B4F] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="text-center flex flex-col items-center space-y-3">
          <Logo
            variant="dark"
            size="large"
            brandName={settings.brand_name}
            logoUrl={settings.logo_url}
          />
          <p className="text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
            Corporate Cloud Admin Portal
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-7 sm:p-8 space-y-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-900">Admin Sign In</h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Sign in with your Supabase Admin email &amp; password to manage businesses, leadership, website settings, and customer inquiries.
            </p>
          </div>

          {!isSupabaseConfigured ? (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2.5 text-xs text-amber-950">
              <div className="flex items-center gap-2 font-bold text-sm">
                <Database className="w-4 h-4 text-amber-700" />
                <span>Supabase Environment Setup Required</span>
              </div>
              <p className="leading-relaxed">
                To enable cloud login and live database editing, create a{' '}
                <code className="px-1.5 py-0.5 rounded bg-amber-100 font-mono">.env</code> file in
                the project root with:
              </p>
              <pre className="p-2.5 rounded-xl bg-slate-900 text-amber-300 font-mono text-[11px] overflow-x-auto">
                {`VITE_SUPABASE_URL=https://your-project.supabase.co\nVITE_SUPABASE_ANON_KEY=your-anon-key`}
              </pre>
              <p className="leading-relaxed">
                Then run{' '}
                <code className="px-1.5 py-0.5 rounded bg-amber-100 font-mono">
                  supabase_schema.sql
                </code>{' '}
                in your Supabase SQL Editor and create an admin user under{' '}
                <strong>Authentication → Users</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@singamgroups.com"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm pl-10 pr-4 py-2.5 rounded-xl outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5 font-display">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] text-slate-900 text-base sm:text-sm pl-10 pr-11 py-2.5 rounded-xl outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl bg-[#D4AF37] hover:bg-[#C29D26] text-slate-900 font-display font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Sign In to Dashboard</span>
                  </>
                )}
              </button>
            </form>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Website</span>
            </Link>
            <span className="text-slate-400">Protected by Supabase Auth</span>
          </div>
        </div>
      </div>
    </div>
  );
}
