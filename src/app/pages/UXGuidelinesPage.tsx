import { useState } from 'react';
import {
  Eye, Zap, Users, Shield, CheckCircle, AlertCircle, Info,
  Lightbulb, Target, Layers, Smartphone, Monitor, ArrowRight,
  X, Search, FileText, BarChart2, Clock, Star, Plus, Trash2,
} from 'lucide-react';

const PRIMARY = '#02563D';
const SECONDARY = '#FF674D';
const ERROR = '#D92D20';
const WARNING = '#F79009';
const SUCCESS = '#039855';

function SectionCard({ icon, title, desc, color = PRIMARY }: { icon: React.ReactNode; title: string; desc: string; color?: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white mb-4" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function RuleBlock({ title, items, type = 'do' }: { title: string; items: string[]; type?: 'do' | 'dont' }) {
  return (
    <div className={`p-4 rounded-xl ${type === 'do' ? 'bg-green-50' : 'bg-red-50'}`}>
      <p className={`text-sm font-semibold mb-3 ${type === 'do' ? 'text-green-700' : 'text-red-700'}`}>
        {type === 'do' ? '✓ Do' : '✗ Don\'t'} — {title}
      </p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
            <span className={type === 'do' ? 'text-green-500' : 'text-red-400'}>•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const tabs = [
  { id: 'cognitive', label: 'Cognitive Load' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'empty-states', label: 'Empty States' },
  { id: 'error-states', label: 'Error States' },
  { id: 'trends', label: '2026 Trends' },
  { id: 'naming', label: 'Naming Guide' },
];

function CognitiveLoad() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Reducing Cognitive Load</h2>
        <p className="text-gray-500">HR managers make 50+ decisions per hour. The UI must do the thinking, not the user.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { icon: <Target size={20} />, title: 'Progressive Disclosure', desc: 'Show only what\'s needed. Hide complexity until requested. Use accordions, drawers, and expandable rows.', color: PRIMARY },
          { icon: <Layers size={20} />, title: 'Visual Hierarchy', desc: 'One primary action per view. Supporting actions are secondary. Destructive actions are tertiary.', color: SECONDARY },
          { icon: <Zap size={20} />, title: 'Smart Defaults', desc: 'Pre-fill dates with today. Default department to user\'s team. Pre-select most common leave type.', color: SUCCESS },
        ].map(c => <SectionCard key={c.title} {...c} />)}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Scan Pattern Optimization</h3>
        <p className="text-sm text-gray-500 mb-5">HR dashboards are scanned in F-pattern. Put critical KPIs at the top. Action buttons top-right. Status indicators leftmost column of tables.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <RuleBlock title="Dashboard Layout" type="do" items={[
            'Put Leave Balance, Headcount, and Pending Approvals as the first stat row',
            'Use color-coded status badges — don\'t rely on text alone',
            'Group related actions together (bulk actions, filters, export)',
            'Show data changes with delta indicators (↑12 from last month)',
          ]} />
          <RuleBlock title="Layout Mistakes" type="dont" items={[
            'Don\'t put filters at the bottom of the page',
            'Don\'t show more than 4 stat cards in a row on desktop',
            'Don\'t use only text to convey status (always add color/icon)',
            'Don\'t break user\'s flow with unnecessary confirmation dialogs',
          ]} />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Reduce Decision Fatigue</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Techniques to implement</p>
            <ul className="space-y-3">
              {[
                { title: 'Recommendations', desc: 'Show "Commonly applied for" suggestions in leave type dropdown' },
                { title: 'Batch Actions', desc: 'Allow approving all pending leaves at once instead of one by one' },
                { title: 'Undo > Confirm', desc: 'Allow undo for reversible actions instead of asking "Are you sure?"' },
                { title: 'Status Persistence', desc: 'Remember last used filters across sessions' },
                { title: 'One-click Actions', desc: 'Quick approve/reject directly from notification, no page navigation required' },
              ].map(t => (
                <li key={t.title} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-0.5" style={{ backgroundColor: '#F0FAF5', color: PRIMARY }}>
                    <CheckCircle size={13} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{t.title}</p>
                    <p className="text-xs text-gray-500">{t.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-700 mb-3">Example: Leave Application UX Improvement</p>
            <div className="space-y-2">
              <div className="p-3 rounded-xl text-xs" style={{ backgroundColor: '#FEF3F2' }}>
                <p className="font-semibold text-red-700 mb-1">❌ Current (Bad UX)</p>
                <p className="text-gray-600">User opens leave form → fills 8 fields → uploads document → submits → gets redirected to home → no confirmation shown</p>
              </div>
              <div className="p-3 rounded-xl text-xs" style={{ backgroundColor: '#ECFDF3' }}>
                <p className="font-semibold text-green-700 mb-1">✓ Improved UX</p>
                <p className="text-gray-600">Leave type pre-selected → date range auto-calculates working days → shows leave balance inline → submits → toast confirmation + email notification</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AccessibilitySection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Accessibility</h2>
        <p className="text-gray-500">WCAG 2.1 AA compliance. HROne serves all employees — including those with visual, motor, and cognitive disabilities.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Color Contrast Ratios</h3>
          <div className="space-y-3">
            {[
              { bg: PRIMARY, text: '#FFFFFF', ratio: '8.2:1', label: 'Primary on White', grade: 'AAA' },
              { bg: SECONDARY, text: '#FFFFFF', ratio: '4.8:1', label: 'Secondary on White', grade: 'AA' },
              { bg: ERROR, text: '#FFFFFF', ratio: '5.1:1', label: 'Error on White', grade: 'AA' },
              { bg: '#F0FAF5', text: PRIMARY, ratio: '6.4:1', label: 'Primary on Light BG', grade: 'AA' },
              { bg: '#F3F4F6', text: '#374151', ratio: '7.2:1', label: 'Text on Neutral BG', grade: 'AAA' },
            ].map(c => (
              <div key={c.label} className="flex items-center gap-3">
                <div className="px-3 py-1.5 rounded text-xs font-medium flex-shrink-0" style={{ backgroundColor: c.bg, color: c.text }}>
                  Aa
                </div>
                <div className="flex-1">
                  <p className="text-xs text-gray-600">{c.label}</p>
                  <p className="text-xs font-mono text-gray-400">{c.ratio}</p>
                </div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${c.grade === 'AAA' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                  {c.grade}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Keyboard Navigation</h3>
          <div className="space-y-3">
            {[
              { key: 'Tab', action: 'Move focus to next interactive element' },
              { key: 'Shift+Tab', action: 'Move focus to previous element' },
              { key: 'Enter / Space', action: 'Activate buttons, checkboxes, links' },
              { key: 'Escape', action: 'Close modals, dropdowns, tooltips' },
              { key: '↑ ↓', action: 'Navigate list items, table rows, menu' },
              { key: '← →', action: 'Navigate tabs, radio groups' },
              { key: 'Home / End', action: 'Jump to first/last item in list' },
            ].map(k => (
              <div key={k.key} className="flex items-center gap-3">
                <kbd className="px-2.5 py-1 rounded text-xs font-mono bg-gray-100 text-gray-700 border border-gray-200 whitespace-nowrap">{k.key}</kbd>
                <p className="text-xs text-gray-600">{k.action}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Accessibility Checklist</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              cat: 'Visual', items: [
                '✓ All interactive elements have visible focus rings',
                '✓ Color is never the only indicator of state',
                '✓ Text is 14px minimum (12px for captions)',
                '✓ Line height is minimum 1.5 for body text',
                '✓ Icons paired with text labels always',
              ]
            },
            {
              cat: 'Interactive', items: [
                '✓ Touch targets minimum 44×44px',
                '✓ Loading states announced to screen readers',
                '✓ Error messages linked to input fields (aria-describedby)',
                '✓ All images have meaningful alt text',
                '✓ Focus trap in modals and drawers',
              ]
            },
            {
              cat: 'Semantic HTML', items: [
                '✓ Heading hierarchy (h1 → h2 → h3) is never skipped',
                '✓ Tables have th headers with scope attributes',
                '✓ Forms have associated labels (not just placeholder)',
                '✓ Buttons vs links used correctly (action vs navigation)',
                '✓ ARIA labels on icon-only buttons',
              ]
            },
            {
              cat: 'Motion & Cognition', items: [
                '✓ Animations respect prefers-reduced-motion',
                '✓ Transitions are max 300ms for UI responses',
                '✓ No auto-playing animations or videos',
                '✓ Error messages are clear and actionable',
                '✓ Timeout warnings with option to extend session',
              ]
            },
          ].map(section => (
            <div key={section.cat}>
              <p className="text-sm font-semibold text-gray-700 mb-2">{section.cat}</p>
              <ul className="space-y-1.5">
                {section.items.map((item, i) => (
                  <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                    <span style={{ color: SUCCESS }}>✓</span>
                    {item.replace('✓ ', '')}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EmptyStatesSection() {
  const emptyExamples = [
    {
      title: 'No Employees Found',
      icon: <Users size={32} />,
      desc: 'Your search returned no results',
      action: 'Clear search',
      type: 'search',
      color: PRIMARY,
      bg: '#F0FAF5',
    },
    {
      title: 'No Pending Approvals',
      icon: <CheckCircle size={32} />,
      desc: 'You\'re all caught up! No actions needed right now.',
      action: null,
      type: 'success',
      color: SUCCESS,
      bg: '#ECFDF3',
    },
    {
      title: 'No Documents Uploaded',
      icon: <FileText size={32} />,
      desc: 'Upload employee documents like offer letters, ID proofs, and contracts.',
      action: 'Upload Document',
      type: 'first-time',
      color: '#0043CE',
      bg: '#EEF6FF',
    },
    {
      title: 'No Data Available',
      icon: <BarChart2 size={32} />,
      desc: 'Performance data will appear here after the review cycle begins.',
      action: 'Set Up Review Cycle',
      type: 'empty-first',
      color: '#7C3AED',
      bg: '#F5F3FF',
    },
  ];
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Empty States</h2>
        <p className="text-gray-500">Empty states are UX opportunities — tell the user what happened and what to do next.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {emptyExamples.map(e => (
          <div key={e.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ backgroundColor: e.bg, color: e.color }}>
              {e.icon}
            </div>
            <h3 className="font-semibold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{e.title}</h3>
            <p className="text-sm text-gray-500 mb-4 max-w-xs">{e.desc}</p>
            {e.action && (
              <button className="px-4 py-2 text-sm font-medium text-white rounded-lg" style={{ backgroundColor: e.color }}>
                {e.action}
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Empty State Formula</h3>
        <div className="grid sm:grid-cols-4 gap-4">
          {[
            { step: '1', title: 'Icon/Illustration', desc: 'Contextual icon that represents what\'s missing. Avoid generic 🔍 for everything.' },
            { step: '2', title: 'Clear Headline', desc: 'State what\'s empty (not just "No data"). "No leave requests this month".' },
            { step: '3', title: 'Helpful Description', desc: 'Explain WHY it\'s empty. Is it first-time? Search returned nothing? Access restricted?' },
            { step: '4', title: 'Primary CTA', desc: 'Give them something to do. "Add employee", "Clear filters", "Start review cycle".' },
          ].map(s => (
            <div key={s.step} className="text-center">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold mx-auto mb-3" style={{ backgroundColor: PRIMARY }}>
                {s.step}
              </div>
              <p className="font-medium text-sm text-gray-800 mb-1">{s.title}</p>
              <p className="text-xs text-gray-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ErrorStatesSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Error States</h2>
        <p className="text-gray-500">Errors are inevitable. The UX around errors determines whether users recover or give up.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Form Validation Errors</h3>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Employee Email</label>
              <input
                value="rahul.mehta@@company"
                readOnly
                className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                style={{ border: `1.5px solid ${ERROR}`, fontFamily: "'DM Sans', sans-serif" }}
              />
              <p className="text-xs flex items-center gap-1.5" style={{ color: ERROR }}>
                <AlertCircle size={12} /> Enter a valid email address (e.g., rahul@company.com)
              </p>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Leave Days</label>
              <input
                value="25"
                readOnly
                className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                style={{ border: `1.5px solid ${ERROR}`, fontFamily: "'DM Sans', sans-serif" }}
              />
              <p className="text-xs flex items-center gap-1.5" style={{ color: ERROR }}>
                <AlertCircle size={12} /> You only have 12 annual leave days remaining
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Page-Level Error States</h3>
          <div className="space-y-3">
            {[
              { type: '404 – Not Found', desc: 'Employee record not found. It may have been removed or you don\'t have access.', action: 'Back to Employee List', color: '#9CA3AF' },
              { type: '403 – Access Denied', desc: 'You don\'t have permission to view payroll data. Contact your HR admin.', action: 'Request Access', color: WARNING },
              { type: '500 – Server Error', desc: 'Something went wrong on our end. We\'re on it! Try again in a moment.', action: 'Retry', color: ERROR },
              { type: 'No Connection', desc: 'You appear to be offline. Changes will sync when you reconnect.', action: 'Check connection', color: '#6B7280' },
            ].map(e => (
              <div key={e.type} className="p-3 rounded-xl border border-gray-100">
                <p className="text-xs font-semibold mb-1" style={{ color: e.color }}>{e.type}</p>
                <p className="text-xs text-gray-600 mb-2">{e.desc}</p>
                <button className="text-xs font-medium" style={{ color: PRIMARY }}>{e.action} →</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Error Writing Guidelines</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold text-green-700 mb-3">✓ Good Error Messages</p>
            <ul className="space-y-3">
              {[
                { label: 'Specific', good: '"Leave request failed: you\'ve exceeded your annual quota"', bad: '"Error occurred"' },
                { label: 'Actionable', good: '"Upload failed. Try a file under 5MB (yours was 12MB)"', bad: '"File upload error"' },
                { label: 'Human', good: '"Oops! We couldn\'t save your changes. Try again."', bad: '"ERR_SAVE_FAILED_0x234"' },
              ].map(e => (
                <li key={e.label} className="space-y-1">
                  <p className="text-xs font-medium text-gray-600">{e.label}</p>
                  <p className="text-xs text-green-700 bg-green-50 px-2 py-1 rounded">{e.good}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-3">The 3-part Error Formula</p>
            <div className="space-y-3">
              {[
                { part: 'What happened', example: '"Your leave request couldn\'t be submitted"' },
                { part: 'Why it happened', example: '"because the selected date is a public holiday"' },
                { part: 'What to do', example: '"Please select a different date and try again"' },
              ].map(p => (
                <div key={p.part} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: PRIMARY }}>
                    {['1', '2', '3'][['What happened', 'Why it happened', 'What to do'].indexOf(p.part)]}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-700">{p.part}</p>
                    <p className="text-xs text-gray-500 italic">{p.example}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendsSection() {
  const trends = [
    {
      title: 'Glassmorphism + Soft Shadows',
      desc: 'Frosted glass effects for modals and overlays. Subtle blur + border for modern depth without harsh drop shadows.',
      demo: (
        <div className="relative h-24 rounded-xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #02563D, #FF674D)' }}>
          <div className="absolute inset-3 rounded-lg p-3" style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)' }}>
            <p className="text-white text-xs font-medium">Glass card</p>
            <p className="text-white/70 text-xs">Frosted overlay effect</p>
          </div>
        </div>
      ),
    },
    {
      title: 'Micro-interactions',
      desc: 'Subtle animations on hover, focus, and state change. Makes the UI feel alive without being distracting.',
      demo: (
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:scale-105 hover:shadow-md" style={{ backgroundColor: PRIMARY }}>
            Hover me
          </button>
          <button className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 transition-all hover:border-green-500 hover:text-green-700">
            Focus state
          </button>
        </div>
      ),
    },
    {
      title: 'Data Clarity > Decoration',
      desc: 'In 2026, HR SaaS prioritizes data clarity. No gradients on charts. Clean tables. Numbers are heroes.',
      demo: (
        <div className="flex items-end gap-2 h-16">
          {[40, 65, 55, 80, 70, 90, 75].map((h, i) => (
            <div key={i} className="flex-1 rounded-t-sm transition-all" style={{ height: `${h}%`, backgroundColor: i === 5 ? PRIMARY : '#E5E7EB' }} />
          ))}
        </div>
      ),
    },
    {
      title: 'Generous Whitespace',
      desc: 'HR dashboards used to be cramped. 2026 trend: breathable layouts with 8pt grid spacing and clear visual zones.',
      demo: (
        <div className="space-y-2">
          <div className="h-6 rounded" style={{ backgroundColor: '#F0FAF5', width: '70%' }} />
          <div className="h-4 rounded" style={{ backgroundColor: '#F3F4F6', width: '50%' }} />
          <div className="h-4 rounded" style={{ backgroundColor: '#F3F4F6', width: '60%' }} />
        </div>
      ),
    },
    {
      title: 'AI-Assisted UX',
      desc: 'Smart suggestions, anomaly highlights, and predictive search. "Did you mean this employee?" before user types the full name.',
      demo: (
        <div className="space-y-1">
          <div className="flex items-center gap-2 p-2 rounded-lg text-xs" style={{ backgroundColor: '#F0FAF5', border: '1px solid #B3DCCC' }}>
            <span style={{ color: PRIMARY }}>✦</span>
            <span className="text-gray-600">Suggested: <strong>Priya Sharma</strong> (based on recent activity)</span>
          </div>
          <div className="flex items-center gap-2 p-2 rounded-lg text-xs bg-gray-50">
            <span className="text-gray-400">✦</span>
            <span className="text-gray-500">Priyanka Patel — Engineering</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Dark Mode Ready',
      desc: 'Use CSS custom properties for all colors. Test every component in dark mode from day one, not as an afterthought.',
      demo: (
        <div className="flex gap-3">
          <div className="flex-1 rounded-lg p-3" style={{ backgroundColor: 'white', border: '1px solid #E5E7EB' }}>
            <div className="h-2 rounded mb-2" style={{ backgroundColor: '#E5E7EB', width: '80%' }} />
            <div className="h-2 rounded" style={{ backgroundColor: '#F3F4F6', width: '60%' }} />
          </div>
          <div className="flex-1 rounded-lg p-3" style={{ backgroundColor: '#1F2937', border: '1px solid #374151' }}>
            <div className="h-2 rounded mb-2" style={{ backgroundColor: '#374151', width: '80%' }} />
            <div className="h-2 rounded" style={{ backgroundColor: '#2D3748', width: '60%' }} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>2026 SaaS Design Trends</h2>
        <p className="text-gray-500">Applied to HRMS. These aren't just aesthetics — they improve usability and trust.</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {trends.map(t => (
          <div key={t.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="mb-4">{t.demo}</div>
            <h3 className="font-semibold text-gray-900 mb-1 text-sm" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{t.title}</h3>
            <p className="text-xs text-gray-500">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function NamingGuideSection() {
  const rules = [
    {
      category: 'Colors', items: [
        { bad: 'green-500', good: 'primary-500 / color-brand', why: 'Semantic names decouple color from value' },
        { bad: 'red-100', good: 'error-light / error-bg', why: 'Usage-based names clarify intent' },
        { bad: 'gray-700', good: 'text-secondary / neutral-700', why: 'Role-based names survive rebrand' },
      ],
    },
    {
      category: 'Components', items: [
        { bad: 'BigCard, SmallCard, Card2', good: 'Card.Stats, Card.Profile, Card.Action', why: 'Use dot notation for variants' },
        { bad: 'BlueButton, GreenButton', good: 'Button.Primary, Button.Success', why: 'Never name by color' },
        { bad: 'NewModal, ModalV2', good: 'LeaveRequestModal, ConfirmDeleteModal', why: 'Name by purpose, not iteration' },
      ],
    },
    {
      category: 'Spacing & Sizes', items: [
        { bad: '8, 12, 20, 24', good: 'xs, sm, md, lg, xl', why: 'T-shirt sizes are intuitive and reusable' },
        { bad: 'padding-top-16px', good: 'space-4 (= 16px)', why: 'Token names abstract the raw value' },
      ],
    },
    {
      category: 'States', items: [
        { bad: 'btn-active, btn-clicked', good: 'btn-state-active, btn-state-pressed', why: 'Prefix state clearly' },
        { bad: 'disabled-input', good: 'input-state-disabled', why: 'Consistent state naming pattern' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Naming Conventions</h2>
        <p className="text-gray-500">Consistent naming reduces cognitive overhead for developers and makes the codebase self-documenting.</p>
      </div>
      {rules.map(rule => (
        <div key={rule.category} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100" style={{ backgroundColor: '#F8FAFB' }}>
            <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{rule.category}</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {rule.items.map((item, i) => (
              <div key={i} className="grid grid-cols-3 gap-4 px-6 py-4 text-sm">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Avoid</p>
                  <code className="text-xs px-2 py-1 rounded bg-red-50 text-red-700">{item.bad}</code>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Use</p>
                  <code className="text-xs px-2 py-1 rounded bg-green-50 text-green-700">{item.good}</code>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Why</p>
                  <p className="text-xs text-gray-600">{item.why}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>What to Remove from v1 System</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { title: 'Remove', items: ['ColoredButton, WhiteButton variants (merge into Button.Primary/Ghost)', 'Card2, NewCard, BigCard naming', 'Hardcoded hex values in components', 'px values in spacing (migrate to tokens)', 'Duplicate modal variants with minor differences'] },
            { title: 'Merge / Consolidate', items: ['Notification + Alert + Toast → unified Feedback component', 'Input + InputField + FormInput → single Input', 'Grey, Gray, LightGray → neutral-100/200/300 tokens', 'Loader + Spinner + Loading → Loader with variants', 'SmallCheckbox + Checkbox → Checkbox with size prop'] },
          ].map(s => (
            <div key={s.title} className={`p-4 rounded-xl ${s.title === 'Remove' ? 'bg-red-50' : 'bg-blue-50'}`}>
              <p className={`font-semibold text-sm mb-3 ${s.title === 'Remove' ? 'text-red-700' : 'text-blue-700'}`}>{s.title}</p>
              <ul className="space-y-1.5">
                {s.items.map((item, i) => (
                  <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                    <span className={s.title === 'Remove' ? 'text-red-400' : 'text-blue-400'}>•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function UXGuidelinesPage() {
  const [activeTab, setActiveTab] = useState('cognitive');

  const renderContent = () => {
    switch (activeTab) {
      case 'cognitive': return <CognitiveLoad />;
      case 'accessibility': return <AccessibilitySection />;
      case 'empty-states': return <EmptyStatesSection />;
      case 'error-states': return <ErrorStatesSection />;
      case 'trends': return <TrendsSection />;
      case 'naming': return <NamingGuideSection />;
      default: return <CognitiveLoad />;
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="bg-white border-b border-gray-100 px-8 pt-6 pb-0 sticky top-0 z-10">
        <div className="flex gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === t.id ? 'border-current' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={activeTab === t.id ? { color: PRIMARY, borderColor: PRIMARY } : {}}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-8">{renderContent()}</div>
    </div>
  );
}
