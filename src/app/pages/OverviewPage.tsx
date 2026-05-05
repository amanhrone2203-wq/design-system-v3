import { useNavigate } from 'react-router';
import {
  ArrowRight, Palette, Type, Grid3x3, Package, Zap, Shield,
  Users, TrendingUp, CheckCircle, Star, Layers, Layout,
} from 'lucide-react';

const PRIMARY = '#02563D';
const SECONDARY = '#FF674D';

const colors = [
  { name: 'CastletonGreen', hex: '#02563D', role: 'Primary / Brand', shade: '500' },
  { name: 'Tomato', hex: '#FF674D', role: 'Secondary / CTA', shade: '500' },
  { name: 'Black', hex: '#000000', role: 'Primary Text', shade: '—' },
  { name: 'White', hex: '#FFFFFF', role: 'Backgrounds', shade: '—', border: true },
  { name: 'Error', hex: '#D92D20', role: 'Destructive', shade: '—' },
  { name: 'Warning', hex: '#F79009', role: 'Alert', shade: '—' },
  { name: 'Success', hex: '#039855', role: 'Positive', shade: '—' },
  { name: 'Information', hex: '#0043CE', role: 'Informative', shade: '—' },
];

const whatIsNew = [
  'Redesigned color system with semantic tokens and dark mode support',
  'New HRDesk data-heavy card components for employee dashboards',
  'Advanced table with inline editing, bulk actions, and skeleton loading',
  'Improved accessibility: WCAG 2.1 AA compliant across all components',
  'Micro-interaction system with consistent hover/focus/active states',
  'New Stepper component for multi-step HR workflows (onboarding, offboarding)',
];

export function OverviewPage() {
  const navigate = useNavigate();

  const stats = [
    { value: '24+', label: 'Components', icon: <Package size={20} /> },
    { value: '7', label: 'Foundation Tokens', icon: <Layers size={20} /> },
    { value: '8pt', label: 'Grid System', icon: <Grid3x3 size={20} /> },
    { value: 'WCAG 2.1', label: 'Accessibility', icon: <Shield size={20} /> },
  ];

  const principles = [
    {
      icon: <Zap size={22} />,
      title: 'Clarity First',
      desc: 'Every element serves a purpose. No decorative noise. HR data is complex — the UI must not be.',
      color: PRIMARY,
    },
    {
      icon: <Users size={22} />,
      title: 'Human-Centered',
      desc: 'Built for HR managers, employees, and admins. Context-aware, role-specific, always empathetic.',
      color: SECONDARY,
    },
    {
      icon: <TrendingUp size={22} />,
      title: 'Scalable',
      desc: 'From 10-person startups to 10,000-person enterprises. Components compose, never conflict.',
      color: '#039855',
    },
    {
      icon: <Shield size={22} />,
      title: 'Trustworthy',
      desc: 'Professional tone, consistent behavior, predictable interactions. Users should feel confident.',
      color: '#0043CE',
    },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Hero */}
      <div
        className="relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${PRIMARY} 0%, #013A29 60%, #024D37 100%)` }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, white 2px, transparent 0)`,
            backgroundSize: '50px 50px',
          }} />
        </div>

        <div className="relative px-8 py-16 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-medium"
            style={{ backgroundColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.9)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <Star size={12} fill="currentColor" />
            HROne Design System — v2.0.0 · 2026 Release
          </div>

          <h1
            className="text-5xl text-white mb-4 tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, lineHeight: 1.15 }}
          >
            Build faster.<br />
            Design smarter.<br />
            <span style={{ color: '#7FFFD4' }}>Ship with confidence.</span>
          </h1>

          <p className="text-white/70 text-lg max-w-2xl mb-8" style={{ lineHeight: 1.7 }}>
            The HROne Design System is the single source of truth for building consistent, accessible, and scalable HRMS interfaces. Every component, token, and guideline — crafted for real HR workflows.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/components/buttons')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: 'white', color: PRIMARY }}
            >
              Explore Components <ArrowRight size={16} />
            </button>
            <button
              onClick={() => navigate('/foundations/colors')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', color: 'white', backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              View Foundations
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
            {stats.map((s, i) => (
              <div key={i} className="rounded-xl p-4" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="text-white/60 mb-2">{s.icon}</div>
                <div className="text-white text-2xl font-bold mb-0.5" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{s.value}</div>
                <div className="text-white/50 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-12 space-y-14">

        {/* Color Preview */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
                Color System
              </h2>
              <p className="text-gray-500 text-sm">8 core tokens · Semantic usage · Dark mode ready</p>
            </div>
            <button
              onClick={() => navigate('/foundations/colors')}
              className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: PRIMARY }}
            >
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {colors.map(c => (
              <div key={c.hex} className="group cursor-pointer">
                <div
                  className="h-14 rounded-xl mb-2 transition-transform group-hover:scale-105 shadow-sm"
                  style={{ backgroundColor: c.hex, border: c.border ? '1px solid #E5E7EB' : 'none' }}
                />
                <p className="text-xs font-semibold text-gray-700 truncate">{c.name}</p>
                <p className="text-xs text-gray-400 font-mono">{c.hex}</p>
                <p className="text-xs text-gray-400">{c.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Preview */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
                Typography
              </h2>
              <p className="text-gray-500 text-sm">Plus Jakarta Sans · DM Sans · Clear hierarchy</p>
            </div>
            <button
              onClick={() => navigate('/foundations/typography')}
              className="flex items-center gap-1.5 text-sm font-medium transition-colors hover:opacity-80"
              style={{ color: PRIMARY }}
            >
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-8 space-y-4 shadow-sm">
            <div>
              <p className="text-xs text-gray-400 mb-1 font-mono">Heading 1 · Plus Jakarta Sans · 40px · 700</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 40, fontWeight: 700, color: '#111827', lineHeight: 1.2 }}>
                Employee Management
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1 font-mono">Heading 3 · Plus Jakarta Sans · 24px · 600</p>
              <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 24, fontWeight: 600, color: '#1F2937', lineHeight: 1.3 }}>
                Q1 Performance Review Cycle
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1 font-mono">Body · DM Sans · 15px · 400</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 400, color: '#4B5563', lineHeight: 1.6 }}>
                Manage your team's leave requests, performance goals, and payroll with a unified interface designed for clarity and speed.
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1 font-mono">Caption · DM Sans · 12px · 400</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 400, color: '#9CA3AF' }}>
                Last synced: 2 minutes ago · 247 employees · Mumbai HQ
              </p>
            </div>
          </div>
        </section>

        {/* Design Principles */}
        <section>
          <h2 className="text-2xl text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
            Design Principles
          </h2>
          <p className="text-gray-500 text-sm mb-6">The values that guide every decision in HROne DS</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {principles.map((p, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-white"
                  style={{ backgroundColor: p.color }}
                >
                  {p.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {p.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What's New */}
        <section>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: SECONDARY }} />
                <h2 className="text-lg font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  What's New in v2.0
                </h2>
              </div>
            </div>
            <div className="p-6 grid sm:grid-cols-2 gap-3">
              {whatIsNew.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: PRIMARY }} />
                  <p className="text-sm text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section>
          <h2 className="text-2xl text-gray-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
            Quick Access
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { title: 'Foundations', desc: 'Colors, typography, spacing, elevation, and more', path: '/foundations/colors', icon: <Palette size={24} />, bg: '#F0FAF5', color: PRIMARY },
              { title: 'Components', desc: '24+ production-ready HRMS components', path: '/components/buttons', icon: <Package size={24} />, bg: '#FFF3F0', color: SECONDARY },
              { title: 'UX Guidelines', desc: 'Accessibility, empty states, cognitive load', path: '/ux-guidelines', icon: <Layout size={24} />, bg: '#EEF6FF', color: '#0043CE' },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => navigate(item.path)}
                className="text-left bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: item.bg, color: item.color }}>
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:opacity-80 transition-opacity" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-sm font-medium" style={{ color: item.color }}>
                  Explore <ArrowRight size={14} />
                </div>
              </button>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}