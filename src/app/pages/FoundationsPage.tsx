import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import {
  Copy, CheckCircle, Sun, Layers,
  User, Users, Calendar, FileText, Settings, Bell, Search, ChevronDown, ChevronRight as ChevRight,
  Plus, Edit, Trash2, Download, Upload, Filter, Eye, EyeOff, Lock, Unlock,
  XCircle, AlertTriangle, Info, Star, Heart, Bookmark,
  Home, Grid, List, BarChart2, PieChart, TrendingUp, ArrowRight,
  Clock, Mail, Phone, MapPin, Building, Briefcase,
} from 'lucide-react';

const PRIMARY = '#02563D';
const SECONDARY = '#FF674D';

function SectionHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-8">
      <h1 className="text-3xl text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>
        {title}
      </h1>
      <p className="text-gray-500">{desc}</p>
    </div>
  );
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

// ===== COLORS =====
const primaryShades = [
  { shade: '25', hex: '#F0FAF5' },
  { shade: '50', hex: '#E0F2EB' },
  { shade: '100', hex: '#B3DCCC' },
  { shade: '200', hex: '#80C4AA' },
  { shade: '300', hex: '#4DAC87' },
  { shade: '400', hex: '#269A6C' },
  { shade: '500', hex: '#02563D', label: 'Base' },
  { shade: '600', hex: '#024D37' },
  { shade: '700', hex: '#014230' },
  { shade: '800', hex: '#013728' },
  { shade: '900', hex: '#012A1E' },
  { shade: '950', hex: '#011C14' },
];
const secondaryShades = [
  { shade: '25', hex: '#FFF8F6' },
  { shade: '50', hex: '#FFF1EE' },
  { shade: '100', hex: '#FFD9D1' },
  { shade: '200', hex: '#FFBFB2' },
  { shade: '300', hex: '#FFA090' },
  { shade: '400', hex: '#FF846E' },
  { shade: '500', hex: '#FF674D', label: 'Base' },
  { shade: '600', hex: '#E55C44' },
  { shade: '700', hex: '#CC523C' },
  { shade: '800', hex: '#B24733' },
  { shade: '900', hex: '#993D2B' },
  { shade: '950', hex: '#7F3323' },
];
const neutralShades = [
  { shade: '25', hex: '#FCFCFC' },
  { shade: '50', hex: '#F9FAFB' },
  { shade: '100', hex: '#F3F4F6' },
  { shade: '200', hex: '#E5E7EB' },
  { shade: '300', hex: '#D1D5DB' },
  { shade: '400', hex: '#9CA3AF' },
  { shade: '500', hex: '#6B7280', label: 'Base' },
  { shade: '600', hex: '#4B5563' },
  { shade: '700', hex: '#374151' },
  { shade: '800', hex: '#1F2937' },
  { shade: '900', hex: '#111827' },
  { shade: '950', hex: '#030712' },
];
const semanticColors = [
  { name: 'Error', hex: '#D92D20', light: '#FEF3F2', token: '--color-error', usage: 'Form errors, destructive actions, alerts' },
  { name: 'Warning', hex: '#F79009', light: '#FFFAEB', token: '--color-warning', usage: 'Pending states, caution alerts' },
  { name: 'Success', hex: '#039855', light: '#ECFDF3', token: '--color-success', usage: 'Approved states, positive feedback' },
  { name: 'Info', hex: '#0043CE', light: '#EEF6FF', token: '--color-info', usage: 'Informational messages, tips' },
];

function ColorPalette({ name, shades }: { name: string; shades: typeof primaryShades }) {
  const [copied, setCopied] = useState('');
  const copy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopied(hex);
    setTimeout(() => setCopied(''), 1500);
  };
  return (
    <div className="mb-6">
      <h3 className="font-semibold text-gray-700 mb-3 text-sm">{name}</h3>
      <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
        {shades.map(s => (
          <button key={s.shade} onClick={() => copy(s.hex)} className="group text-left">
            <div
              className="h-10 rounded-lg mb-1.5 transition-transform group-hover:scale-105 relative"
              style={{ backgroundColor: s.hex, border: s.hex === '#FCFCFC' || s.hex === '#F9FAFB' || s.hex === '#F3F4F6' ? '1px solid #E5E7EB' : 'none' }}
            >
              {copied === s.hex && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <CheckCircle size={14} className="text-white" />
                </div>
              )}
            </div>
            <p className="text-xs font-mono text-gray-500">{s.shade}</p>
            {s.label && <p className="text-xs font-semibold" style={{ color: PRIMARY }}>↑ {s.label}</p>}
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorsSection() {
  return (
    <div>
      <SectionHeader title="Color System" desc="HROne's color system is built on semantic tokens — enabling dark mode, theming, and accessibility from day one." />
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Brand Palette</h2>
          <p className="text-sm text-gray-500 mb-6">Click any swatch to copy its hex value</p>
          <ColorPalette name="Primary — CastletonGreen" shades={primaryShades} />
          <ColorPalette name="Secondary — Tomato" shades={secondaryShades} />
          <ColorPalette name="Neutral — Gray" shades={neutralShades} />
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Semantic Colors</h2>
          <p className="text-sm text-gray-500 mb-6">Used for system states, feedback, and status indicators</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {semanticColors.map(c => (
              <div key={c.name} className="flex items-start gap-4 p-4 rounded-xl" style={{ backgroundColor: c.light }}>
                <div className="w-12 h-12 rounded-xl flex-shrink-0" style={{ backgroundColor: c.hex }} />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{c.name}</p>
                  <p className="font-mono text-xs text-gray-400 mb-1">{c.hex}</p>
                  <p className="text-xs text-gray-600">{c.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Usage Rules</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-700 mb-3 text-sm flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs">✓</span>
                Do
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Use Primary-500 for main CTAs and interactive elements</li>
                <li>• Use Secondary-500 for accent actions and highlights</li>
                <li>• Use Semantic colors only for their intended states</li>
                <li>• Maintain 4.5:1 contrast ratio for text (WCAG AA)</li>
                <li>• Use Neutral-50/100 for page backgrounds</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-700 mb-3 text-sm flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-red-100 text-red-700 flex items-center justify-center text-xs">✗</span>
                Don't
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Don't use Error red for anything non-error</li>
                <li>• Don't use Primary-100/200 for text (too light)</li>
                <li>• Don't use raw black (#000) for body text — use Neutral-900</li>
                <li>• Don't mix brand colors randomly — follow token rules</li>
                <li>• Don't use more than 3 colors in a single component</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ===== TYPOGRAPHY =====
const typeScale = [
  { name: 'Display', size: '48px', weight: '700', font: 'Plus Jakarta Sans', lineHeight: '1.1', usage: 'Hero sections, dashboard welcome' },
  { name: 'H1', size: '40px', weight: '700', font: 'Plus Jakarta Sans', lineHeight: '1.2', usage: 'Page titles' },
  { name: 'H2', size: '32px', weight: '700', font: 'Plus Jakarta Sans', lineHeight: '1.25', usage: 'Section headers' },
  { name: 'H3', size: '24px', weight: '600', font: 'Plus Jakarta Sans', lineHeight: '1.3', usage: 'Card titles, modal headers' },
  { name: 'H4', size: '20px', weight: '600', font: 'Plus Jakarta Sans', lineHeight: '1.35', usage: 'Sub-section labels' },
  { name: 'H5', size: '16px', weight: '600', font: 'Plus Jakarta Sans', lineHeight: '1.4', usage: 'Table headers, form labels' },
  { name: 'Body LG', size: '16px', weight: '400', font: 'DM Sans', lineHeight: '1.6', usage: 'Long-form content, descriptions' },
  { name: 'Body MD', size: '14px', weight: '400', font: 'DM Sans', lineHeight: '1.6', usage: 'Default body, table cells' },
  { name: 'Body SM', size: '13px', weight: '400', font: 'DM Sans', lineHeight: '1.5', usage: 'Secondary info, metadata' },
  { name: 'Caption', size: '12px', weight: '400', font: 'DM Sans', lineHeight: '1.5', usage: 'Timestamps, helper text' },
  { name: 'Overline', size: '11px', weight: '600', font: 'DM Sans', lineHeight: '1.4', usage: 'Labels, category markers' },
  { name: 'Code', size: '13px', weight: '400', font: 'JetBrains Mono', lineHeight: '1.6', usage: 'Code snippets, IDs, tokens' },
];

function TypographySection() {
  return (
    <div>
      <SectionHeader title="Typography" desc="Two typefaces, clear hierarchy, maximum readability for dense HR data." />
      <div className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { font: 'Plus Jakarta Sans', role: 'Headings', weights: ['200', '300', '400', '500', '600', '700', '800'], note: 'Used for all h1–h5 elements, dashboard titles, modal headers' },
            { font: 'DM Sans', role: 'Body, Tables, Forms', weights: ['300', '400', '500', '600', '700'], note: 'Used for body copy, form inputs, table cells, captions' },
          ].map(f => (
            <Card key={f.font} className="p-6">
              <div className="mb-4">
                <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">{f.role}</p>
                <h2 style={{ fontFamily: `'${f.font}', sans-serif`, fontWeight: 700, fontSize: 28, color: '#111827' }}>{f.font}</h2>
              </div>
              <div className="space-y-1 mb-4">
                {f.weights.map(w => (
                  <p key={w} style={{ fontFamily: `'${f.font}', sans-serif`, fontWeight: Number(w), fontSize: 15, color: '#374151' }}>
                    The quick brown fox — weight {w}
                  </p>
                ))}
              </div>
              <p className="text-xs text-gray-400">{f.note}</p>
            </Card>
          ))}
        </div>

        <Card className="overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Type Scale</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {typeScale.map((t, i) => (
              <div key={i} className="flex items-center gap-4 px-6 py-3 hover:bg-gray-50 transition-colors">
                <div className="w-20 flex-shrink-0">
                  <p className="text-xs font-mono text-gray-400">{t.size}</p>
                  <p className="text-xs font-mono text-gray-400">/{t.weight}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: t.font.includes('JetBrains') ? 'monospace' : `'${t.font}', sans-serif`,
                      fontSize: Math.min(parseInt(t.size), 28),
                      fontWeight: Number(t.weight),
                      color: '#111827',
                      lineHeight: t.lineHeight,
                    }}
                    className="truncate"
                  >
                    {t.name} — Employee Dashboard
                  </p>
                </div>
                <div className="w-36 flex-shrink-0 hidden sm:block">
                  <p className="text-xs text-gray-400">{t.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Typography Rules</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { rule: 'Line Height', values: ['Headings: 1.1–1.3', 'Body: 1.5–1.65', 'UI elements: 1.4–1.5'] },
              { rule: 'Letter Spacing', values: ['Headings: -0.02em to 0', 'Body: 0 (default)', 'Overline/Labels: +0.05em'] },
              { rule: 'Max Line Width', values: ['Headings: 700px', 'Body: 680px', 'Captions: 600px'] },
            ].map(r => (
              <div key={r.rule} className="p-4 rounded-xl" style={{ backgroundColor: '#F8FAFB' }}>
                <p className="font-semibold text-gray-700 text-sm mb-2">{r.rule}</p>
                <ul className="space-y-1">
                  {r.values.map((v, i) => <li key={i} className="text-xs text-gray-500 font-mono">{v}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ===== SPACING =====
const spacingTokens = [
  { token: 'space-1', value: '4px', usage: 'Icon gap, inline spacing' },
  { token: 'space-2', value: '8px', usage: 'Tight element spacing' },
  { token: 'space-3', value: '12px', usage: 'List item gaps' },
  { token: 'space-4', value: '16px', usage: 'Component internal padding' },
  { token: 'space-5', value: '20px', usage: 'Card sections' },
  { token: 'space-6', value: '24px', usage: 'Card padding default' },
  { token: 'space-8', value: '32px', usage: 'Section gaps' },
  { token: 'space-10', value: '40px', usage: 'Large sections' },
  { token: 'space-12', value: '48px', usage: 'Page sections' },
  { token: 'space-16', value: '64px', usage: 'Major page divisions' },
  { token: 'space-20', value: '80px', usage: 'Hero sections' },
  { token: 'space-24', value: '96px', usage: 'Page-level spacing' },
];

function SpacingSection() {
  return (
    <div>
      <SectionHeader title="Spacing System" desc="Built on an 8pt grid. Every measurement is a multiple of 4px for pixel-perfect layouts." />
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>The 8pt Grid</h2>
          <p className="text-sm text-gray-500 mb-6">Base unit: 4px | Primary unit: 8px | All spacing is multiples of 4px</p>
          <div className="space-y-3">
            {spacingTokens.map(t => (
              <div key={t.token} className="flex items-center gap-4">
                <div className="w-28 flex-shrink-0">
                  <p className="text-xs font-mono text-gray-600">{t.token}</p>
                  <p className="text-xs font-mono text-gray-400">{t.value}</p>
                </div>
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="h-6 rounded flex-shrink-0"
                    style={{ width: parseInt(t.value) * 2, backgroundColor: PRIMARY, opacity: 0.7 }}
                  />
                  <p className="text-xs text-gray-400">{t.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Spacing Rules</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="font-medium text-sm text-gray-700">Component Internal Spacing</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Button padding: 8px 16px (sm) / 10px 20px (md) / 12px 24px (lg)</li>
                <li>• Card padding: 20px (compact) / 24px (default) / 32px (spacious)</li>
                <li>• Form field gap: 16px between fields</li>
                <li>• Table cell padding: 12px 16px</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-sm text-gray-700">Layout Spacing</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• Sidebar width: 256px (desktop), 64px (collapsed)</li>
                <li>• Page content max-width: 1280px</li>
                <li>• Page padding: 32px (desktop), 16px (mobile)</li>
                <li>• Section gap: 48px between major sections</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ===== GRID =====
function GridSection() {
  return (
    <div>
      <SectionHeader title="Grid System" desc="12-column grid with responsive breakpoints designed for HRMS dashboards." />
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Breakpoints</h2>
          <div className="space-y-3">
            {[
              { bp: 'xs', min: '0px', max: '375px', cols: 4, gutter: '16px', usage: 'Small mobile' },
              { bp: 'sm', min: '376px', max: '767px', cols: 4, gutter: '16px', usage: 'Mobile' },
              { bp: 'md', min: '768px', max: '1023px', cols: 8, gutter: '24px', usage: 'Tablet' },
              { bp: 'lg', min: '1024px', max: '1279px', cols: 12, gutter: '24px', usage: 'Desktop' },
              { bp: 'xl', min: '1280px', max: '1535px', cols: 12, gutter: '32px', usage: 'Large desktop' },
              { bp: '2xl', min: '1536px+', max: '—', cols: 12, gutter: '32px', usage: 'Ultra-wide' },
            ].map(b => (
              <div key={b.bp} className="flex items-center gap-4 p-3 rounded-xl" style={{ backgroundColor: '#F8FAFB' }}>
                <div className="w-10 h-8 rounded-md flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: PRIMARY }}>
                  {b.bp}
                </div>
                <div className="flex-1 grid grid-cols-4 gap-2 text-xs">
                  <div><span className="text-gray-400">Min: </span><span className="font-mono font-medium">{b.min}</span></div>
                  <div><span className="text-gray-400">Cols: </span><span className="font-mono font-medium">{b.cols}</span></div>
                  <div><span className="text-gray-400">Gutter: </span><span className="font-mono font-medium">{b.gutter}</span></div>
                  <div className="text-gray-400">{b.usage}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>12-Column Grid Preview</h2>
          <div className="grid grid-cols-12 gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="text-center rounded py-3 text-xs font-mono text-white" style={{ backgroundColor: PRIMARY, opacity: 0.4 + (i % 3) * 0.2 }}>
                {i + 1}
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {[
              { label: 'Full width', cols: 'col-span-12', example: 'Page header, data tables' },
              { label: '2/3 + 1/3', cols: 'col-span-8 + col-span-4', example: 'Dashboard main + sidebar' },
              { label: '1/2 + 1/2', cols: 'col-span-6 + col-span-6', example: 'Two-panel forms' },
              { label: '1/4 × 4', cols: 'col-span-3 × 4', example: 'Stat cards row' },
              { label: '1/3 × 3', cols: 'col-span-4 × 3', example: 'Feature cards' },
            ].map(r => (
              <div key={r.label} className="flex items-center gap-3 text-sm">
                <span className="w-24 text-gray-500 text-xs">{r.label}</span>
                <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded">{r.cols}</span>
                <span className="text-gray-400 text-xs">{r.example}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ===== ELEVATION =====
const shadows = [
  { name: 'shadow-xs', value: '0px 1px 2px rgba(0,0,0,0.05)', usage: 'Subtle cards, inline elements' },
  { name: 'shadow-sm', value: '0px 1px 3px rgba(0,0,0,0.1), 0px 1px 2px rgba(0,0,0,0.06)', usage: 'Default card elevation' },
  { name: 'shadow-md', value: '0px 4px 6px rgba(0,0,0,0.07), 0px 2px 4px rgba(0,0,0,0.06)', usage: 'Hover states, dropdowns' },
  { name: 'shadow-lg', value: '0px 10px 15px rgba(0,0,0,0.1), 0px 4px 6px rgba(0,0,0,0.05)', usage: 'Modals, date pickers' },
  { name: 'shadow-xl', value: '0px 20px 25px rgba(0,0,0,0.1), 0px 10px 10px rgba(0,0,0,0.04)', usage: 'Tooltips on dark BG' },
  { name: 'shadow-focus', value: `0px 0px 0px 3px rgba(2,86,61,0.2)`, usage: 'Keyboard focus ring' },
];

function ElevationSection() {
  return (
    <div>
      <SectionHeader title="Elevation" desc="Soft shadow system using rgba. No harsh borders — elevation communicates hierarchy." />
      <Card className="p-6">
        <h2 className="font-semibold text-gray-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Shadow Scale</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shadows.map(s => (
            <div key={s.name} className="flex flex-col items-center gap-4">
              <div
                className="w-32 h-20 rounded-xl bg-white"
                style={{ boxShadow: s.value }}
              />
              <div className="text-center">
                <p className="font-mono text-sm font-medium text-gray-700">{s.name}</p>
                <p className="text-xs text-gray-400 mt-1">{s.usage}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 p-4 rounded-xl text-sm text-gray-600" style={{ backgroundColor: '#F0FAF5' }}>
          <strong style={{ color: PRIMARY }}>Key Principle:</strong> Use elevation instead of borders to separate content. Borders add visual noise. A card at elevation-sm on a gray background reads clearly without borders.
        </div>
      </Card>
    </div>
  );
}

// ===== BORDERS =====
const radiusTokens = [
  { name: 'radius-sm', value: '4px', usage: 'Tags, badges, code chips' },
  { name: 'radius-md', value: '6px', usage: 'Buttons (sm), inputs' },
  { name: 'radius-lg', value: '8px', usage: 'Buttons (md/lg), form fields' },
  { name: 'radius-xl', value: '12px', usage: 'Cards (compact)' },
  { name: 'radius-2xl', value: '16px', usage: 'Cards (default), modals' },
  { name: 'radius-3xl', value: '24px', usage: 'Hero cards, feature blocks' },
  { name: 'radius-full', value: '9999px', usage: 'Avatars, pills, toggles' },
];

function BordersSection() {
  return (
    <div>
      <SectionHeader title="Borders & Radius" desc="Consistent radius tokens create visual cohesion. Minimal borders, maximum clarity." />
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-6" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Border Radius Scale</h2>
          <div className="flex flex-wrap gap-6">
            {radiusTokens.map(r => (
              <div key={r.name} className="flex flex-col items-center gap-3">
                <div
                  className="w-16 h-16 border-2"
                  style={{ borderRadius: r.value, borderColor: PRIMARY, backgroundColor: '#F0FAF5' }}
                />
                <div className="text-center">
                  <p className="font-mono text-xs font-medium text-gray-700">{r.name}</p>
                  <p className="text-xs text-gray-400">{r.value}</p>
                  <p className="text-xs text-gray-400 mt-1 max-w-20">{r.usage}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Border Rules</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: 'When to use borders', items: ['Input field boundaries', 'Table row dividers', 'Tabs/navigation active indicator', 'Separators between sections'] },
              { title: 'When NOT to use borders', items: ['Card-on-card separation (use elevation)', 'Sidebar navigation items', 'Hover states (use bg color change)', 'Decorative purposes'] },
            ].map(b => (
              <div key={b.title} className="p-4 rounded-xl" style={{ backgroundColor: '#F8FAFB' }}>
                <p className="font-medium text-gray-700 mb-3 text-sm">{b.title}</p>
                <ul className="space-y-1">
                  {b.items.map((item, i) => <li key={i} className="text-xs text-gray-500">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ===== ICONOGRAPHY =====

function IconographySection() {
  const iconGroups = [
    {
      label: 'Navigation', icons: [
        { icon: <Home size={20} />, name: 'Home' }, { icon: <Grid size={20} />, name: 'Grid' },
        { icon: <List size={20} />, name: 'List' }, { icon: <Settings size={20} />, name: 'Settings' },
        { icon: <ChevronDown size={20} />, name: 'ChevronDown' }, { icon: <ChevRight size={20} />, name: 'ChevronRight' },
        { icon: <Search size={20} />, name: 'Search' }, { icon: <Bell size={20} />, name: 'Bell' },
      ],
    },
    {
      label: 'HR & People', icons: [
        { icon: <User size={20} />, name: 'User' }, { icon: <Users size={20} />, name: 'Users' },
        { icon: <Briefcase size={20} />, name: 'Briefcase' }, { icon: <Building size={20} />, name: 'Building' },
        { icon: <Calendar size={20} />, name: 'Calendar' }, { icon: <Clock size={20} />, name: 'Clock' },
        { icon: <FileText size={20} />, name: 'FileText' }, { icon: <Mail size={20} />, name: 'Mail' },
      ],
    },
    {
      label: 'Actions', icons: [
        { icon: <Plus size={20} />, name: 'Plus' }, { icon: <Edit size={20} />, name: 'Edit' },
        { icon: <Trash2 size={20} />, name: 'Trash2' }, { icon: <Download size={20} />, name: 'Download' },
        { icon: <Upload size={20} />, name: 'Upload' }, { icon: <Filter size={20} />, name: 'Filter' },
        { icon: <Eye size={20} />, name: 'Eye' }, { icon: <Lock size={20} />, name: 'Lock' },
      ],
    },
    {
      label: 'Status', icons: [
        { icon: <CheckCircle size={20} />, name: 'CheckCircle' }, { icon: <XCircle size={20} />, name: 'XCircle' },
        { icon: <AlertTriangle size={20} />, name: 'AlertTriangle' }, { icon: <Info size={20} />, name: 'Info' },
        { icon: <Star size={20} />, name: 'Star' }, { icon: <Heart size={20} />, name: 'Heart' },
        { icon: <TrendingUp size={20} />, name: 'TrendingUp' }, { icon: <BarChart2 size={20} />, name: 'BarChart2' },
      ],
    },
  ];

  return (
    <div>
      <SectionHeader title="Iconography" desc="Lucide React icon library — consistent line style, 20px default size, 1.5px stroke." />
      <div className="space-y-6">
        <Card className="p-6">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Library', value: 'Lucide React v0.487', detail: 'Line style, consistent stroke' },
              { label: 'Default Size', value: '20px (md)', detail: '16px (sm), 24px (lg)' },
              { label: 'Stroke Width', value: '1.5px', detail: '1px for decorative, 2px for emphasis' },
            ].map(s => (
              <div key={s.label} className="p-3 rounded-xl" style={{ backgroundColor: '#F8FAFB' }}>
                <p className="text-xs text-gray-400">{s.label}</p>
                <p className="font-semibold text-gray-800 text-sm">{s.value}</p>
                <p className="text-xs text-gray-400">{s.detail}</p>
              </div>
            ))}
          </div>
          {iconGroups.map(g => (
            <div key={g.label} className="mb-6">
              <p className="text-sm font-medium text-gray-500 mb-3">{g.label}</p>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                {g.icons.map(ic => (
                  <div key={ic.name} className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer group">
                    <div className="text-gray-600 group-hover:text-gray-900 transition-colors">{ic.icon}</div>
                    <p className="text-xs text-gray-400 text-center leading-tight">{ic.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Card>
        <Card className="p-6">
          <h2 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Icon Usage Rules</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
            <ul className="space-y-2">
              <li>✓ Always pair icons with text labels for primary actions</li>
              <li>✓ Icon-only buttons must have aria-label</li>
              <li>✓ Use consistent size within the same UI region</li>
              <li>✓ Use filled variant (lucide fill) only for active/selected states</li>
            </ul>
            <ul className="space-y-2">
              <li>✗ Don't use icons as pure decoration without purpose</li>
              <li>✗ Don't mix icon styles (no mixing outline + filled)</li>
              <li>✗ Don't resize icons below 14px — readability drops</li>
              <li>✗ Don't use custom SVGs when Lucide has an equivalent</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  );
}

const tabs = [
  { id: 'colors', label: 'Colors' },
  { id: 'typography', label: 'Typography' },
  { id: 'spacing', label: 'Spacing' },
  { id: 'grid', label: 'Grid' },
  { id: 'elevation', label: 'Elevation' },
  { id: 'borders', label: 'Borders' },
  { id: 'iconography', label: 'Iconography' },
];

export function FoundationsPage() {
  const { tab = 'colors' } = useParams();
  const navigate = useNavigate();

  const renderSection = () => {
    switch (tab) {
      case 'colors': return <ColorsSection />;
      case 'typography': return <TypographySection />;
      case 'spacing': return <SpacingSection />;
      case 'grid': return <GridSection />;
      case 'elevation': return <ElevationSection />;
      case 'borders': return <BordersSection />;
      case 'iconography': return <IconographySection />;
      default: return <ColorsSection />;
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="bg-white border-b border-gray-100 px-8 pt-6 pb-0 sticky top-0 z-10">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => navigate(`/foundations/${t.id}`)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                tab === t.id
                  ? 'border-current'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={tab === t.id ? { color: PRIMARY, borderColor: PRIMARY } : {}}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-8">
        {renderSection()}
      </div>
    </div>
  );
}
