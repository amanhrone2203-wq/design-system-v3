import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import {
  ChevronDown, ChevronRight, ChevronUp, User, Users, X, Plus, Check,
  Search, Filter, Download, Upload, Eye, Trash2, Edit, MoreHorizontal,
  Bell, AlertCircle, Info, CheckCircle, AlertTriangle, Star, StarOff,
  Calendar, Clock, Mail, Phone, Building, Briefcase, ArrowRight,
  Settings, LogOut, Home, Grid, FileText, BarChart2, HelpCircle,
  Loader2, Image, File, ChevronLeft, Lock, Globe, Zap,
} from 'lucide-react';

const PRIMARY = '#02563D';
const SECONDARY = '#FF674D';
const ERROR = '#D92D20';
const WARNING = '#F79009';
const SUCCESS = '#039855';
const INFO = '#0043CE';

// ======= HELPERS =======
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-3">{children}</p>
  );
}
function DemoCard({ label, children, className = '' }: { label?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-gray-50 rounded-xl p-5 border border-gray-100 ${className}`}>
      {label && <p className="text-xs font-medium text-gray-400 mb-3">{label}</p>}
      {children}
    </div>
  );
}
function DocBlock({ title, desc, children, dos, donts, variants, states, mistakes, bestPractices }: {
  title: string; desc: string; children: React.ReactNode;
  dos?: string[]; donts?: string[]; variants?: string[]; states?: string[];
  mistakes?: string[]; bestPractices?: string[];
}) {
  const [showDoc, setShowDoc] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
      <div className="px-6 pt-6 pb-4 border-b border-gray-50">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{title}</h2>
            <p className="text-sm text-gray-500">{desc}</p>
          </div>
          <button
            onClick={() => setShowDoc(!showDoc)}
            className="text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors"
            style={{ borderColor: PRIMARY, color: PRIMARY }}
          >
            {showDoc ? 'Hide Docs' : 'View Docs'}
          </button>
        </div>
      </div>

      <div className="p-6">{children}</div>

      {showDoc && (
        <div className="border-t border-gray-100 bg-gray-50 p-6 space-y-5">
          {variants && variants.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Variants</p>
              <div className="flex flex-wrap gap-2">
                {variants.map(v => <span key={v} className="text-xs bg-white border border-gray-200 px-2.5 py-1 rounded-md text-gray-600">{v}</span>)}
              </div>
            </div>
          )}
          {states && states.length > 0 && (
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">States</p>
              <div className="flex flex-wrap gap-2">
                {states.map(s => <span key={s} className="text-xs bg-white border border-gray-200 px-2.5 py-1 rounded-md text-gray-600">{s}</span>)}
              </div>
            </div>
          )}
          {(dos || donts) && (
            <div className="grid sm:grid-cols-2 gap-4">
              {dos && (
                <div>
                  <p className="text-sm font-semibold text-green-700 mb-2">✓ Best Practices</p>
                  <ul className="space-y-1">{dos.map((d, i) => <li key={i} className="text-xs text-gray-600 flex gap-2"><span className="text-green-500">•</span>{d}</li>)}</ul>
                </div>
              )}
              {donts && (
                <div>
                  <p className="text-sm font-semibold text-red-700 mb-2">✗ Common Mistakes</p>
                  <ul className="space-y-1">{donts.map((d, i) => <li key={i} className="text-xs text-gray-600 flex gap-2"><span className="text-red-400">•</span>{d}</li>)}</ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ======= BUTTON COMPONENT =======
function Btn({ variant = 'primary', size = 'md', disabled = false, loading = false, icon, children }: {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'outline';
  size?: 'sm' | 'md' | 'lg'; disabled?: boolean; loading?: boolean;
  icon?: React.ReactNode; children: React.ReactNode;
}) {
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5 text-sm' };
  const styles: Record<string, React.CSSProperties> = {
    primary: { backgroundColor: disabled ? '#9CA3AF' : PRIMARY, color: 'white' },
    secondary: { backgroundColor: disabled ? '#F3F4F6' : '#FF674D', color: disabled ? '#9CA3AF' : 'white' },
    ghost: { backgroundColor: 'transparent', color: disabled ? '#9CA3AF' : PRIMARY, border: 'none' },
    destructive: { backgroundColor: disabled ? '#F3F4F6' : ERROR, color: disabled ? '#9CA3AF' : 'white' },
    outline: { backgroundColor: 'white', color: disabled ? '#9CA3AF' : PRIMARY, border: `1.5px solid ${disabled ? '#E5E7EB' : PRIMARY}` },
  };
  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-lg font-medium transition-all ${sizes[size]} ${!disabled ? 'hover:opacity-90 active:scale-95' : 'cursor-not-allowed'}`}
      style={styles[variant]}
    >
      {loading ? <Loader2 size={14} className="animate-spin" /> : icon}
      {children}
    </button>
  );
}

function ButtonsSection() {
  const [loading, setLoading] = useState(false);
  const triggerLoad = () => { setLoading(true); setTimeout(() => setLoading(false), 2000); };
  return (
    <DocBlock
      title="Buttons"
      desc="The primary interaction element. Every button communicates an action with clear intent."
      variants={['Primary', 'Secondary', 'Ghost', 'Destructive', 'Outline']}
      states={['Default', 'Hover', 'Active', 'Disabled', 'Loading']}
      dos={[
        'Use Primary for the most important action on a page',
        'Use Ghost for secondary/tertiary actions in dense UIs',
        'Always label destructive buttons clearly (Delete, Remove, Archive)',
        'Use loading state to give feedback during async operations',
        'Size: SM for tables/tight UIs, MD for forms/cards, LG for hero CTAs',
      ]}
      donts={[
        'Don\'t use more than 1 Primary button per view',
        'Don\'t use Destructive for non-destructive actions',
        'Don\'t disable buttons silently — show why it\'s disabled',
        'Don\'t use icon-only buttons without aria-label',
      ]}
    >
      <div className="space-y-5">
        <div>
          <SectionLabel>Variants</SectionLabel>
          <div className="flex flex-wrap gap-3">
            <Btn variant="primary">Approve Leave</Btn>
            <Btn variant="secondary">Add Employee</Btn>
            <Btn variant="outline">Export CSV</Btn>
            <Btn variant="ghost">Cancel</Btn>
            <Btn variant="destructive">Delete Record</Btn>
          </div>
        </div>
        <div>
          <SectionLabel>Sizes</SectionLabel>
          <div className="flex items-center flex-wrap gap-3">
            <Btn size="sm" variant="primary">Small</Btn>
            <Btn size="md" variant="primary">Medium</Btn>
            <Btn size="lg" variant="primary">Large</Btn>
          </div>
        </div>
        <div>
          <SectionLabel>With Icons</SectionLabel>
          <div className="flex flex-wrap gap-3">
            <Btn variant="primary" icon={<Plus size={14} />}>New Employee</Btn>
            <Btn variant="outline" icon={<Download size={14} />}>Export</Btn>
            <Btn variant="ghost" icon={<Filter size={14} />}>Filter</Btn>
            <Btn variant="destructive" icon={<Trash2 size={14} />}>Delete</Btn>
          </div>
        </div>
        <div>
          <SectionLabel>States</SectionLabel>
          <div className="flex flex-wrap gap-3">
            <Btn variant="primary">Active</Btn>
            <Btn variant="primary" disabled>Disabled</Btn>
            <Btn variant="primary" loading={loading} icon={<Loader2 size={14} />} onClick={triggerLoad as any}>
              {loading ? 'Saving...' : 'Save Changes'}
            </Btn>
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= INPUT / FORMS =======
function InputDemo({ label, placeholder, type = 'text', error, success, disabled, prefix, suffix }: {
  label?: string; placeholder?: string; type?: string; error?: string; success?: boolean;
  disabled?: boolean; prefix?: React.ReactNode; suffix?: React.ReactNode;
}) {
  const [val, setVal] = useState('');
  const borderColor = error ? ERROR : success ? SUCCESS : '#E5E7EB';
  const focusBorder = error ? ERROR : PRIMARY;
  return (
    <div className="space-y-1.5">
      {label && <label className="text-sm font-medium text-gray-700" style={{ fontFamily: "'DM Sans', sans-serif" }}>{label}</label>}
      <div className="relative flex items-center">
        {prefix && <span className="absolute left-3 text-gray-400">{prefix}</span>}
        <input
          type={type}
          disabled={disabled}
          value={val}
          onChange={e => setVal(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-lg px-3 py-2.5 text-sm outline-none transition-all"
          style={{
            paddingLeft: prefix ? 36 : 12,
            paddingRight: suffix ? 36 : 12,
            border: `1.5px solid ${borderColor}`,
            backgroundColor: disabled ? '#F9FAFB' : 'white',
            color: disabled ? '#9CA3AF' : '#111827',
            fontFamily: "'DM Sans', sans-serif",
          }}
          onFocus={e => { e.target.style.borderColor = focusBorder; e.target.style.boxShadow = `0 0 0 3px rgba(2,86,61,0.12)`; }}
          onBlur={e => { e.target.style.borderColor = borderColor; e.target.style.boxShadow = 'none'; }}
        />
        {suffix && <span className="absolute right-3 text-gray-400">{suffix}</span>}
      </div>
      {error && <p className="text-xs" style={{ color: ERROR }}>{error}</p>}
      {success && <p className="text-xs" style={{ color: SUCCESS }}>Looks good!</p>}
    </div>
  );
}

function FormsSection() {
  const [formData, setFormData] = useState({ name: '', email: '', dept: '', empId: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name) e.name = 'Full name is required';
    if (!formData.email || !formData.email.includes('@')) e.email = 'Enter a valid email address';
    if (!formData.dept) e.dept = 'Department is required';
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length > 0) { setErrors(e); return; }
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setErrors({});
  };

  return (
    <DocBlock
      title="Forms & Inputs"
      desc="The backbone of HR data entry. Every field must be clear, forgiving, and provide real-time feedback."
      variants={['Text', 'Email', 'Password', 'Search', 'Textarea', 'Select', 'Date', 'Number']}
      states={['Default', 'Focus', 'Filled', 'Error', 'Success', 'Disabled', 'Read-only']}
      dos={[
        'Always show inline validation — not just on submit',
        'Use helper text below fields to explain expected format',
        'Group related fields visually',
        'Auto-focus the first field in a modal form',
        'Use placeholder as example, not as label replacement',
      ]}
      donts={[
        'Don\'t clear form on validation error — preserve user input',
        'Don\'t use placeholder as the only label — it disappears',
        'Don\'t stack more than 6 fields without a visual break',
        'Don\'t use red borders without an error message',
      ]}
    >
      <div className="space-y-6">
        <div>
          <SectionLabel>Input Variants</SectionLabel>
          <div className="grid sm:grid-cols-2 gap-4">
            <InputDemo label="Full Name" placeholder="e.g. Priya Sharma" />
            <InputDemo label="Email Address" placeholder="priya@company.com" type="email" prefix={<Mail size={15} />} />
            <InputDemo label="Password" type="password" placeholder="Min 8 characters" suffix={<Eye size={15} />} />
            <InputDemo label="Search Employee" placeholder="Name, ID or department..." prefix={<Search size={15} />} />
            <InputDemo label="Employee ID" placeholder="EMP-2024-001" error="This ID already exists" />
            <InputDemo label="Phone Number" placeholder="+91 98765 43210" prefix={<Phone size={15} />} success />
          </div>
        </div>

        <div>
          <SectionLabel>Disabled & Read-only</SectionLabel>
          <div className="grid sm:grid-cols-2 gap-4">
            <InputDemo label="Department" placeholder="Engineering" disabled />
            <InputDemo label="Employee Code" placeholder="EMP-0042" disabled />
          </div>
        </div>

        <div>
          <SectionLabel>Full Form Example — Add Employee</SectionLabel>
          <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-xl p-5 space-y-4">
            {submitted && (
              <div className="flex items-center gap-3 p-3 rounded-lg text-sm" style={{ backgroundColor: '#ECFDF3', color: SUCCESS }}>
                <CheckCircle size={16} /> Employee added successfully!
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Full Name *</label>
                <input
                  value={formData.name}
                  onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Rahul Mehta"
                  className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ border: `1.5px solid ${errors.name ? ERROR : '#E5E7EB'}`, fontFamily: "'DM Sans', sans-serif" }}
                />
                {errors.name && <p className="text-xs" style={{ color: ERROR }}>{errors.name}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Work Email *</label>
                <input
                  value={formData.email}
                  onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                  placeholder="rahul@company.com"
                  className="w-full rounded-lg px-3 py-2.5 text-sm outline-none"
                  style={{ border: `1.5px solid ${errors.email ? ERROR : '#E5E7EB'}`, fontFamily: "'DM Sans', sans-serif" }}
                />
                {errors.email && <p className="text-xs" style={{ color: ERROR }}>{errors.email}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Department *</label>
                <select
                  value={formData.dept}
                  onChange={e => setFormData(p => ({ ...p, dept: e.target.value }))}
                  className="w-full rounded-lg px-3 py-2.5 text-sm outline-none bg-white"
                  style={{ border: `1.5px solid ${errors.dept ? ERROR : '#E5E7EB'}`, fontFamily: "'DM Sans', sans-serif" }}
                >
                  <option value="">Select department</option>
                  <option>Engineering</option>
                  <option>Product</option>
                  <option>Design</option>
                  <option>HR</option>
                  <option>Finance</option>
                </select>
                {errors.dept && <p className="text-xs" style={{ color: ERROR }}>{errors.dept}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Joining Date</label>
                <input type="date" className="w-full rounded-lg px-3 py-2.5 text-sm outline-none" style={{ border: '1.5px solid #E5E7EB', fontFamily: "'DM Sans', sans-serif" }} />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">Cancel</button>
              <button type="submit" className="px-5 py-2 text-sm font-medium text-white rounded-lg transition-all hover:opacity-90" style={{ backgroundColor: PRIMARY }}>
                Add Employee
              </button>
            </div>
          </form>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= TABLE =======
const employees = [
  { id: 'EMP-001', name: 'Priya Sharma', role: 'Product Manager', dept: 'Product', status: 'Active', salary: '₹18L', joined: 'Jan 2022' },
  { id: 'EMP-002', name: 'Rahul Mehta', role: 'Senior Engineer', dept: 'Engineering', status: 'Active', salary: '₹24L', joined: 'Mar 2021' },
  { id: 'EMP-003', name: 'Sneha Patel', role: 'HR Specialist', dept: 'HR', status: 'On Leave', salary: '₹12L', joined: 'Jun 2023' },
  { id: 'EMP-004', name: 'Arjun Nair', role: 'UX Designer', dept: 'Design', status: 'Active', salary: '₹15L', joined: 'Sep 2022' },
  { id: 'EMP-005', name: 'Kavya Reddy', role: 'Finance Analyst', dept: 'Finance', status: 'Inactive', salary: '₹14L', joined: 'Dec 2020' },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, { bg: string; color: string }> = {
    'Active': { bg: '#ECFDF3', color: SUCCESS },
    'On Leave': { bg: '#FFFAEB', color: WARNING },
    'Inactive': { bg: '#FEF3F2', color: ERROR },
  };
  const s = styles[status] || { bg: '#F3F4F6', color: '#6B7280' };
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: s.bg, color: s.color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
      {status}
    </span>
  );
}

function TableSection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [sortCol, setSortCol] = useState('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [search, setSearch] = useState('');

  const toggleSelect = (id: string) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const toggleAll = () => setSelected(selected.length === employees.length ? [] : employees.map(e => e.id));

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.dept.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DocBlock
      title="Table"
      desc="Data-heavy component for employee lists, payroll, attendance, and reports."
      variants={['Default', 'Sortable', 'Selectable', 'With actions', 'With filters', 'Paginated', 'Skeleton loading']}
      states={['Default', 'Loading', 'Empty', 'Error', 'Selected rows']}
      dos={[
        'Always provide column sorting for text/date/number columns',
        'Show row count and selection count clearly',
        'Use skeleton loading — not spinner — for table data',
        'Provide bulk actions only when rows are selected',
        'Freeze first column for wide tables with horizontal scroll',
      ]}
      donts={[
        'Don\'t show more than 8-10 columns without horizontal scroll',
        'Don\'t paginate with less than 10 items per page',
        'Don\'t use different font sizes within table cells',
        'Don\'t truncate important data without tooltip',
      ]}
    >
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {/* Table Toolbar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search employees..."
                className="pl-8 pr-3 py-1.5 text-xs border border-gray-200 rounded-lg outline-none focus:border-green-500 w-48"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              />
            </div>
            {selected.length > 0 && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ backgroundColor: '#F0FAF5', color: PRIMARY }}>
                {selected.length} selected
                <button className="hover:opacity-70">
                  <X size={12} />
                </button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {selected.length > 0 && (
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border text-red-600 border-red-200 hover:bg-red-50 transition-colors">
                <Trash2 size={12} /> Delete
              </button>
            )}
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
              <Download size={12} /> Export
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg text-white" style={{ backgroundColor: PRIMARY }}>
              <Plus size={12} /> Add Employee
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100" style={{ backgroundColor: '#F8FAFB' }}>
                <th className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.length === employees.length}
                    onChange={toggleAll}
                    className="rounded"
                  />
                </th>
                {['Employee', 'ID', 'Department', 'Role', 'Status', 'Salary', 'Joined', ''].map(h => (
                  <th key={h} className="text-left px-3 py-3 text-xs font-semibold text-gray-500 whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp, i) => (
                <tr
                  key={emp.id}
                  className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${selected.includes(emp.id) ? 'bg-green-50/50' : ''}`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(emp.id)}
                      onChange={() => toggleSelect(emp.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0"
                        style={{ backgroundColor: [PRIMARY, SECONDARY, '#7C3AED', '#0043CE', '#D97706'][i % 5] }}>
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-sm font-medium text-gray-900 whitespace-nowrap">{emp.name}</span>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-xs font-mono text-gray-400">{emp.id}</td>
                  <td className="px-3 py-3 text-sm text-gray-600">{emp.dept}</td>
                  <td className="px-3 py-3 text-sm text-gray-600">{emp.role}</td>
                  <td className="px-3 py-3"><StatusBadge status={emp.status} /></td>
                  <td className="px-3 py-3 text-sm font-medium text-gray-700">{emp.salary}</td>
                  <td className="px-3 py-3 text-sm text-gray-400 whitespace-nowrap">{emp.joined}</td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"><Eye size={14} /></button>
                      <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"><Edit size={14} /></button>
                      <button className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-400">Showing {filtered.length} of {employees.length} employees</p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map(p => (
              <button key={p} className={`w-7 h-7 rounded text-xs font-medium transition-colors ${p === 1 ? 'text-white' : 'text-gray-500 hover:bg-gray-100'}`}
                style={p === 1 ? { backgroundColor: PRIMARY } : {}}>
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= CARDS =======
function CardsSection() {
  return (
    <DocBlock
      title="Cards"
      desc="The primary content container for HR data. From simple info cards to data-heavy HRDesk cards."
      variants={['Default', 'Stats card', 'Employee profile', 'HRDesk data card', 'Action card', 'Announcement']}
      dos={[
        'Keep card content scannable — use clear hierarchy',
        'Show most important data prominently (large number, bold name)',
        'Use skeleton loading for async card content',
        'Cards should have a clear primary action',
      ]}
      donts={[
        'Don\'t mix too many data types in one card',
        'Don\'t use card borders when using on white background — use shadow',
        'Don\'t exceed 6 data points per card',
      ]}
    >
      <div className="space-y-6">
        <div>
          <SectionLabel>Stat Cards (HRDesk Style)</SectionLabel>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Employees', value: '1,247', change: '+12 this month', icon: <Users size={20} />, color: PRIMARY, bg: '#F0FAF5' },
              { label: 'On Leave Today', value: '38', change: '3.0% of workforce', icon: <Calendar size={20} />, color: WARNING, bg: '#FFFAEB' },
              { label: 'Open Positions', value: '24', change: '8 urgent roles', icon: <Briefcase size={20} />, color: INFO, bg: '#EEF6FF' },
              { label: 'Pending Approvals', value: '7', change: '2 overdue', icon: <AlertCircle size={20} />, color: SECONDARY, bg: '#FFF1EE' },
            ].map(c => (
              <div key={c.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: c.bg, color: c.color }}>
                    {c.icon}
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{c.value}</p>
                <p className="text-xs font-medium text-gray-500">{c.label}</p>
                <p className="text-xs text-gray-400 mt-1">{c.change}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Employee Profile Card</SectionLabel>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { name: 'Priya Sharma', role: 'Product Manager', dept: 'Product', status: 'Active', emp: 'EMP-001', tenure: '2y 3m' },
              { name: 'Rahul Mehta', role: 'Senior Engineer', dept: 'Engineering', status: 'Active', emp: 'EMP-002', tenure: '3y 1m' },
              { name: 'Sneha Patel', role: 'HR Specialist', dept: 'Human Resources', status: 'On Leave', emp: 'EMP-003', tenure: '8m' },
            ].map((emp, i) => (
              <div key={emp.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="h-20" style={{ background: `linear-gradient(135deg, ${[PRIMARY, SECONDARY, '#7C3AED'][i]} 0%, ${['#013A29', '#CC4E37', '#5B21B6'][i]} 100%)` }} />
                <div className="px-5 pb-5 -mt-8">
                  <div className="w-16 h-16 rounded-2xl border-4 border-white flex items-center justify-center text-white text-xl font-bold mb-3"
                    style={{ backgroundColor: [PRIMARY, SECONDARY, '#7C3AED'][i] }}>
                    {emp.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <p className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{emp.name}</p>
                  <p className="text-xs text-gray-500 mb-3">{emp.role} · {emp.dept}</p>
                  <div className="flex items-center justify-between">
                    <StatusBadge status={emp.status} />
                    <span className="text-xs text-gray-400 font-mono">{emp.emp}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                    <button className="flex-1 text-xs py-1.5 rounded-lg font-medium border transition-colors hover:bg-gray-50" style={{ color: PRIMARY, borderColor: '#E5E7EB' }}>View Profile</button>
                    <button className="flex-1 text-xs py-1.5 rounded-lg font-medium text-white transition-colors" style={{ backgroundColor: PRIMARY }}>Message</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= BADGES & CHIPS =======
function BadgesSection() {
  const [chips, setChips] = useState(['Engineering', 'Full-time', 'Mumbai', 'Senior']);
  const removeChip = (chip: string) => setChips(p => p.filter(c => c !== chip));
  return (
    <DocBlock
      title="Badge & Chips"
      desc="Status indicators, filter tags, and category labels. Keep them concise — max 2-3 words."
      variants={['Status badges', 'Filter chips', 'Category tags', 'Removable chips', 'Count badges']}
      states={['Default', 'Selected', 'Removable', 'Disabled']}
      dos={[
        'Use consistent color-to-meaning mapping across the app',
        'Keep badge text under 12 characters',
        'Use dot indicator for status badges to reinforce color meaning',
        'Removable chips should have a clear X button with adequate touch target',
      ]}
      donts={[
        'Don\'t use badges for primary actions',
        'Don\'t use too many badge colors on one screen',
        'Don\'t use badges for long text — truncate or use a different pattern',
      ]}
    >
      <div className="space-y-5">
        <div>
          <SectionLabel>Status Badges</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Active', bg: '#ECFDF3', color: SUCCESS },
              { label: 'On Leave', bg: '#FFFAEB', color: WARNING },
              { label: 'Inactive', bg: '#FEF3F2', color: ERROR },
              { label: 'Probation', bg: '#EEF6FF', color: INFO },
              { label: 'Onboarding', bg: '#F5F3FF', color: '#7C3AED' },
              { label: 'Offboarding', bg: '#FFF1EE', color: SECONDARY },
            ].map(b => (
              <span key={b.label} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" style={{ backgroundColor: b.bg, color: b.color }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: b.color }} />{b.label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Priority Badges</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Critical', bg: '#FEF3F2', color: ERROR },
              { label: 'High', bg: '#FFF1EE', color: SECONDARY },
              { label: 'Medium', bg: '#FFFAEB', color: WARNING },
              { label: 'Low', bg: '#F0FAF5', color: SUCCESS },
            ].map(b => (
              <span key={b.label} className="inline-flex items-center px-3 py-1 rounded text-xs font-semibold uppercase tracking-wide" style={{ backgroundColor: b.bg, color: b.color }}>
                {b.label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Filter Chips (Removable)</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {chips.map(chip => (
              <span key={chip} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border"
                style={{ backgroundColor: '#F0FAF5', color: PRIMARY, borderColor: '#B3DCCC' }}>
                {chip}
                <button onClick={() => removeChip(chip)} className="hover:opacity-60 transition-opacity">
                  <X size={11} />
                </button>
              </span>
            ))}
            <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border border-dashed border-gray-300 text-gray-400 hover:border-gray-400 transition-colors">
              <Plus size={11} /> Add filter
            </button>
          </div>
        </div>

        <div>
          <SectionLabel>Count Badges</SectionLabel>
          <div className="flex items-center gap-4">
            {[
              { label: 'Notifications', count: 12 },
              { label: 'Messages', count: 3 },
              { label: 'Pending Approvals', count: 7 },
              { label: 'Alerts', count: 2 },
            ].map(b => (
              <div key={b.label} className="flex items-center gap-2">
                <span className="text-sm text-gray-600">{b.label}</span>
                <span className="w-5 h-5 rounded-full text-xs font-bold text-white flex items-center justify-center"
                  style={{ backgroundColor: b.count > 5 ? ERROR : PRIMARY, fontSize: 10 }}>
                  {b.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= ACCORDION =======
function AccordionSection() {
  const [open, setOpen] = useState<number | null>(0);
  const items = [
    { q: 'How do I apply for leave?', a: 'Navigate to Leave Management → Apply Leave. Select leave type, dates, and reason. Your manager will be notified for approval. You\'ll receive an email confirmation once a decision is made.' },
    { q: 'How is payroll calculated for mid-month joiners?', a: 'Payroll is calculated on a pro-rata basis. If you joined on the 15th of a 30-day month, you\'ll receive 50% of the monthly CTC. The calculation is: (CTC ÷ Working Days in Month) × Days Worked.' },
    { q: 'Can I edit my personal information?', a: 'Basic information like address and emergency contacts can be edited from Profile → Personal Info. For changes to official documents (PAN, Aadhaar), raise an HR ticket as these require verification.' },
    { q: 'What is the performance review cycle?', a: 'HROne runs quarterly performance reviews (Q1–Q4). Mid-year reviews happen in July. Annual appraisals are in January. You\'ll be notified 2 weeks before each cycle begins.' },
  ];
  return (
    <DocBlock
      title="Accordion"
      desc="Progressive disclosure for FAQs, policy details, and expandable form sections. Reduces cognitive load."
      variants={['Single expand', 'Multi expand', 'With icons', 'Nested', 'Flush (no border)']}
      states={['Collapsed', 'Expanded', 'Disabled', 'Loading content']}
      dos={[
        'Use for content that not every user needs to see',
        'Lead with the most commonly asked question',
        'Keep question text short and scannable',
        'Animate expand/collapse smoothly (200-300ms)',
      ]}
      donts={[
        'Don\'t hide critical information in accordions',
        'Don\'t nest more than 2 levels deep',
        'Don\'t use for navigation — use tabs or sidebar',
      ]}
    >
      <div className="rounded-xl border border-gray-200 overflow-hidden divide-y divide-gray-100">
        {items.map((item, i) => (
          <div key={i}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-800 text-sm">{item.q}</span>
              <span className={`text-gray-400 transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}>
                <ChevronDown size={16} />
              </span>
            </button>
            {open === i && (
              <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed" style={{ borderTop: '1px solid #F3F4F6' }}>
                {item.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </DocBlock>
  );
}

// ======= AVATAR =======
function AvatarSection() {
  const sizes = [
    { size: 24, label: 'XS', text: 12 },
    { size: 32, label: 'SM', text: 13 },
    { size: 40, label: 'MD', text: 14 },
    { size: 48, label: 'LG', text: 15 },
    { size: 56, label: 'XL', text: 17 },
    { size: 72, label: '2XL', text: 20 },
  ];
  const people = [
    { name: 'Priya Sharma', color: PRIMARY },
    { name: 'Rahul Mehta', color: SECONDARY },
    { name: 'Sneha Patel', color: '#7C3AED' },
    { name: 'Arjun Nair', color: '#0043CE' },
  ];
  return (
    <DocBlock
      title="Avatar"
      desc="Represents a user or entity. Always pair with a name for accessibility."
      variants={['Initial fallback', 'Photo', 'Group/Stack', 'With status dot', 'With badge']}
      states={['Default', 'Online', 'Away', 'Do Not Disturb', 'Offline']}
      dos={[
        'Always have an alt text or aria-label',
        'Use initials as fallback when photo fails',
        'Use status dot for real-time presence indicators',
        'Limit stacked avatars to 5 before showing +N',
      ]}
      donts={[
        'Don\'t use avatar without context (name nearby)',
        'Don\'t resize avatars freely — use the defined scale',
        'Don\'t use square avatars for people (use rounded)',
      ]}
    >
      <div className="space-y-6">
        <div>
          <SectionLabel>Size Scale</SectionLabel>
          <div className="flex items-end gap-4">
            {sizes.map(s => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <div
                  className="rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
                  style={{ width: s.size, height: s.size, backgroundColor: PRIMARY, fontSize: s.text }}
                >
                  PS
                </div>
                <p className="text-xs text-gray-400">{s.label}</p>
                <p className="text-xs font-mono text-gray-300">{s.size}px</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>With Status Indicator</SectionLabel>
          <div className="flex items-center gap-4">
            {[
              { label: 'Online', color: SUCCESS },
              { label: 'Away', color: WARNING },
              { label: 'DND', color: ERROR },
              { label: 'Offline', color: '#9CA3AF' },
            ].map((s, i) => (
              <div key={s.label} className="flex flex-col items-center gap-2">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                    style={{ backgroundColor: people[i]?.color || PRIMARY }}>
                    {people[i]?.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white" style={{ backgroundColor: s.color }} />
                </div>
                <p className="text-xs text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Stacked Group</SectionLabel>
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              {people.map((p, i) => (
                <div
                  key={p.name}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-semibold border-2 border-white"
                  style={{ backgroundColor: p.color, marginLeft: i === 0 ? 0 : -10, zIndex: people.length - i }}
                >
                  {p.name.split(' ').map(n => n[0]).join('')}
                </div>
              ))}
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold border-2 border-white" style={{ backgroundColor: '#F3F4F6', color: '#6B7280', marginLeft: -10 }}>
                +8
              </div>
            </div>
            <p className="text-sm text-gray-500">12 team members</p>
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= MODAL / DIALOG =======
function DialogSection() {
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  return (
    <DocBlock
      title="Dialog & Modal"
      desc="Focused overlay for critical tasks. Use sparingly — modals interrupt workflow."
      variants={['Default', 'Confirmation', 'Full-screen', 'Drawer (side panel)', 'Alert dialog']}
      states={['Hidden', 'Opening', 'Open', 'Closing']}
      dos={[
        'Keep modal content focused on a single task',
        'Always provide a clear close mechanism (X, Escape, Cancel)',
        'Use confirmation dialogs for destructive actions',
        'Focus trap inside modal for accessibility',
        'Limit form fields to 4-5 in a modal — use full page for complex forms',
      ]}
      donts={[
        'Don\'t nest modals inside modals',
        'Don\'t open modals without user action',
        'Don\'t use modals for simple notifications — use toasts',
        'Don\'t put long scrollable lists inside modals',
      ]}
    >
      <div className="space-y-4">
        <SectionLabel>Triggers</SectionLabel>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setOpen(true)}
            className="px-4 py-2 text-sm font-medium text-white rounded-lg"
            style={{ backgroundColor: PRIMARY }}
          >
            Open Form Modal
          </button>
          <button
            onClick={() => setConfirmOpen(true)}
            className="px-4 py-2 text-sm font-medium rounded-lg border"
            style={{ color: ERROR, borderColor: '#FECACA' }}
          >
            Delete Confirmation
          </button>
        </div>

        {/* Form Modal */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-900" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Request Leave</h3>
                <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><X size={16} /></button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Leave Type</label>
                  <select className="w-full rounded-lg px-3 py-2.5 text-sm border border-gray-200 outline-none" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <option>Annual Leave</option>
                    <option>Sick Leave</option>
                    <option>Casual Leave</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700">From</label>
                    <input type="date" className="w-full rounded-lg px-3 py-2.5 text-sm border border-gray-200 outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-gray-700">To</label>
                    <input type="date" className="w-full rounded-lg px-3 py-2.5 text-sm border border-gray-200 outline-none" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-gray-700">Reason</label>
                  <textarea rows={3} className="w-full rounded-lg px-3 py-2.5 text-sm border border-gray-200 outline-none resize-none" placeholder="Brief reason for leave..." style={{ fontFamily: "'DM Sans', sans-serif" }} />
                </div>
              </div>
              <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
                <button onClick={() => setOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800">Cancel</button>
                <button onClick={() => setOpen(false)} className="px-5 py-2 text-sm font-medium text-white rounded-lg" style={{ backgroundColor: PRIMARY }}>Submit Request</button>
              </div>
            </div>
          </div>
        )}

        {/* Confirmation */}
        {confirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setConfirmOpen(false)} />
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4 mx-auto" style={{ backgroundColor: '#FEF3F2' }}>
                <Trash2 size={20} style={{ color: ERROR }} />
              </div>
              <h3 className="font-semibold text-gray-900 text-center mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Delete Employee Record?</h3>
              <p className="text-sm text-gray-500 text-center mb-6">This action cannot be undone. All associated leave, payroll, and performance data will be permanently removed.</p>
              <div className="flex gap-3">
                <button onClick={() => setConfirmOpen(false)} className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50">Cancel</button>
                <button onClick={() => setConfirmOpen(false)} className="flex-1 px-4 py-2.5 text-sm font-medium rounded-lg text-white" style={{ backgroundColor: ERROR }}>Yes, Delete</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DocBlock>
  );
}

// ======= NOTIFICATIONS =======
function NotificationSection() {
  const [toasts, setToasts] = useState<{ id: number; type: string; msg: string }[]>([]);
  let toastId = 0;
  const addToast = (type: string, msg: string) => {
    const id = ++toastId;
    setToasts(p => [...p, { id, type, msg }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3000);
  };
  const toastStyles: Record<string, { bg: string; color: string; icon: React.ReactNode }> = {
    success: { bg: '#ECFDF3', color: SUCCESS, icon: <CheckCircle size={16} /> },
    error: { bg: '#FEF3F2', color: ERROR, icon: <AlertCircle size={16} /> },
    warning: { bg: '#FFFAEB', color: WARNING, icon: <AlertTriangle size={16} /> },
    info: { bg: '#EEF6FF', color: INFO, icon: <Info size={16} /> },
  };
  return (
    <DocBlock
      title="Notification & Toast"
      desc="System feedback and real-time alerts. Toasts for transient info, banners for persistent alerts."
      variants={['Toast (success/error/warning/info)', 'Banner alert', 'System notification', 'In-app notification list']}
      states={['Visible', 'Auto-dismiss', 'Persistent', 'With action']}
      dos={[
        'Auto-dismiss success toasts after 3-4 seconds',
        'Keep error toasts persistent until dismissed',
        'Show toasts in top-right (desktop) or top (mobile)',
        'Max 3 toasts visible at once — queue the rest',
      ]}
      donts={[
        'Don\'t use toasts for critical errors — use inline or modal',
        'Don\'t overload with notifications — respect user attention',
        'Don\'t show the same notification repeatedly',
      ]}
    >
      <div className="space-y-5">
        <div>
          <SectionLabel>Toast Triggers</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {[
              { type: 'success', label: 'Success', msg: 'Leave approved successfully!' },
              { type: 'error', label: 'Error', msg: 'Failed to save changes. Try again.' },
              { type: 'warning', label: 'Warning', msg: 'Leave balance is running low.' },
              { type: 'info', label: 'Info', msg: 'Performance review starts next week.' },
            ].map(t => (
              <button key={t.type} onClick={() => addToast(t.type, t.msg)}
                className="px-3 py-2 text-xs font-medium rounded-lg border transition-colors"
                style={{ color: toastStyles[t.type].color, borderColor: toastStyles[t.type].color, backgroundColor: toastStyles[t.type].bg }}>
                {t.label} Toast
              </button>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Inline Alert Banners</SectionLabel>
          <div className="space-y-2">
            {[
              { type: 'success', msg: 'Your payroll has been processed for December 2025.' },
              { type: 'error', msg: 'Document upload failed. File size must be under 5MB.' },
              { type: 'warning', msg: 'Your session will expire in 15 minutes. Save your work.' },
              { type: 'info', msg: 'New leave policy effective from January 1, 2026.' },
            ].map(b => (
              <div key={b.type} className="flex items-start gap-3 p-3 rounded-xl text-sm"
                style={{ backgroundColor: toastStyles[b.type].bg, color: toastStyles[b.type].color }}>
                {toastStyles[b.type].icon}
                <span>{b.msg}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Toast display */}
        <div className="fixed top-4 right-4 z-50 space-y-2 pointer-events-none">
          {toasts.map(t => (
            <div key={t.id} className="flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm pointer-events-auto"
              style={{ backgroundColor: toastStyles[t.type].bg, color: toastStyles[t.type].color, border: `1px solid ${toastStyles[t.type].color}22`, minWidth: 280 }}>
              {toastStyles[t.type].icon}
              <span className="flex-1">{t.msg}</span>
              <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="opacity-60 hover:opacity-100">
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </DocBlock>
  );
}

// ======= STEPPER =======
function StepperSection() {
  const [step, setStep] = useState(0);
  const steps = ['Personal Info', 'Job Details', 'Compensation', 'Documents', 'Review'];
  return (
    <DocBlock
      title="Stepper"
      desc="Guides users through multi-step HR workflows like onboarding, offboarding, and performance review."
      variants={['Horizontal', 'Vertical', 'With icons', 'Numbered', 'Progress bar style']}
      states={['Pending', 'Active', 'Completed', 'Error']}
      dos={[
        'Show total steps upfront (Step 2 of 5)',
        'Allow going back to previous steps',
        'Save progress between steps (don\'t lose data)',
        'Show a summary before final submission',
      ]}
      donts={[
        'Don\'t use more than 7 steps — break into multiple flows',
        'Don\'t auto-advance without user confirmation',
        'Don\'t prevent navigation to completed steps',
      ]}
    >
      <div className="space-y-6">
        <SectionLabel>Employee Onboarding Flow</SectionLabel>
        {/* Stepper */}
        <div className="overflow-x-auto pb-2">
          <div className="flex items-center min-w-max">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center">
                <button onClick={() => setStep(i)} className="flex flex-col items-center gap-2">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all"
                    style={{
                      backgroundColor: i < step ? SUCCESS : i === step ? PRIMARY : '#E5E7EB',
                      color: i <= step ? 'white' : '#9CA3AF',
                    }}
                  >
                    {i < step ? <Check size={16} /> : i + 1}
                  </div>
                  <p className="text-xs whitespace-nowrap font-medium" style={{ color: i === step ? PRIMARY : i < step ? '#374151' : '#9CA3AF' }}>
                    {s}
                  </p>
                </button>
                {i < steps.length - 1 && (
                  <div className="h-0.5 w-16 mx-2 mt-[-18px]" style={{ backgroundColor: i < step ? SUCCESS : '#E5E7EB' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm font-medium text-gray-500 mb-1">Step {step + 1} of {steps.length}</p>
          <h3 className="font-semibold text-gray-900 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{steps[step]}</h3>
          <div className="h-20 rounded-lg flex items-center justify-center text-gray-300 text-sm" style={{ backgroundColor: '#F8FAFB', border: '1px dashed #E5E7EB' }}>
            {steps[step]} form fields go here
          </div>
          <div className="flex justify-between mt-4">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium border rounded-lg disabled:opacity-40 text-gray-600 hover:bg-gray-50"
            >
              <ChevronLeft size={14} /> Back
            </button>
            <button
              onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white rounded-lg"
              style={{ backgroundColor: PRIMARY }}
            >
              {step === steps.length - 1 ? 'Complete' : 'Next'} <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= TABS =======
function TabsSection() {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = [
    { label: 'Overview', count: null },
    { label: 'Leave', count: 12 },
    { label: 'Payroll', count: null },
    { label: 'Performance', count: 3 },
    { label: 'Documents', count: 5 },
  ];
  return (
    <DocBlock
      title="Tabs"
      desc="Organize related content at the same level. Common in employee profiles, dashboards, and settings pages."
      variants={['Line tabs', 'Pill tabs', 'Boxed tabs', 'Vertical tabs', 'With count badge']}
      states={['Default', 'Active', 'Hover', 'Disabled']}
      dos={[
        'Use tabs for content at the same hierarchy level',
        'Label tabs concisely — max 2 words',
        'Keep tab count between 3 and 7',
        'Show count badges only when count is actionable info',
      ]}
      donts={[
        'Don\'t use tabs for multi-step flows — use steppers',
        'Don\'t hide critical information inside tabs that require scrolling to find',
        'Don\'t use tabs if content is always visible',
      ]}
    >
      <div className="space-y-6">
        <div>
          <SectionLabel>Line Tabs (Default)</SectionLabel>
          <div className="border-b border-gray-200">
            <div className="flex gap-0 overflow-x-auto scrollbar-hide">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className="flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors"
                  style={{
                    borderColor: activeTab === i ? PRIMARY : 'transparent',
                    color: activeTab === i ? PRIMARY : '#6B7280',
                  }}
                >
                  {tab.label}
                  {tab.count !== null && (
                    <span className="px-1.5 py-0.5 rounded text-xs"
                      style={{ backgroundColor: activeTab === i ? '#F0FAF5' : '#F3F4F6', color: activeTab === i ? PRIMARY : '#6B7280' }}>
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 text-sm text-gray-500">
            Content for <strong className="text-gray-700">{tabs[activeTab].label}</strong> tab appears here.
          </div>
        </div>

        <div>
          <SectionLabel>Pill Tabs</SectionLabel>
          <div className="flex gap-2 flex-wrap p-1 rounded-xl inline-flex" style={{ backgroundColor: '#F3F4F6' }}>
            {['All Employees', 'Active', 'On Leave', 'Inactive'].map((tab, i) => (
              <button
                key={i}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={i === 0 ? { backgroundColor: 'white', color: PRIMARY, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' } : { color: '#6B7280' }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= LOADER =======
function LoaderSection() {
  return (
    <DocBlock
      title="Loader"
      desc="Communicate system progress. Skeleton for content loading, spinner for actions."
      variants={['Skeleton (card)', 'Skeleton (table)', 'Skeleton (list)', 'Spinner', 'Progress bar', 'Dot loader']}
      dos={[
        'Use skeleton loaders for content — they show layout shape',
        'Use spinner only for short operations (<2s) like button actions',
        'Show progress bar for long operations (file upload, data export)',
        'Match skeleton shape to actual content layout',
      ]}
      donts={[
        'Don\'t use spinner for page/section loading — use skeleton',
        'Don\'t animate skeleton too fast (>1.5s pulse is jarring)',
        'Don\'t show multiple different loaders on same page',
      ]}
    >
      <div className="space-y-6">
        <div>
          <SectionLabel>Skeleton — Employee Card</SectionLabel>
          <div className="grid sm:grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full animate-pulse" style={{ backgroundColor: '#E5E7EB' }} />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 rounded animate-pulse" style={{ backgroundColor: '#E5E7EB', width: '70%' }} />
                    <div className="h-2.5 rounded animate-pulse" style={{ backgroundColor: '#F3F4F6', width: '50%' }} />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2.5 rounded animate-pulse" style={{ backgroundColor: '#F3F4F6' }} />
                  <div className="h-2.5 rounded animate-pulse" style={{ backgroundColor: '#F3F4F6', width: '85%' }} />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 flex-1 rounded-lg animate-pulse" style={{ backgroundColor: '#F3F4F6' }} />
                  <div className="h-8 flex-1 rounded-lg animate-pulse" style={{ backgroundColor: '#F3F4F6' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Skeleton — Table Rows</SectionLabel>
          <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b" style={{ backgroundColor: '#F8FAFB' }}>
              <div className="flex gap-4">
                {['30%', '20%', '15%', '15%', '20%'].map((w, i) => (
                  <div key={i} className="h-3 rounded animate-pulse" style={{ backgroundColor: '#E5E7EB', width: w }} />
                ))}
              </div>
            </div>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="px-4 py-3.5 border-b border-gray-50 flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full animate-pulse flex-shrink-0" style={{ backgroundColor: '#E5E7EB' }} />
                {['25%', '20%', '15%', '15%', '25%'].map((w, j) => (
                  <div key={j} className="h-3 rounded animate-pulse" style={{ backgroundColor: '#F3F4F6', width: w }} />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Spinners</SectionLabel>
          <div className="flex items-center gap-8">
            {[16, 24, 32, 40].map(size => (
              <div key={size} className="flex flex-col items-center gap-2">
                <Loader2 size={size} className="animate-spin" style={{ color: PRIMARY }} />
                <p className="text-xs text-gray-400">{size}px</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Progress Bar</SectionLabel>
          <div className="space-y-3">
            {[
              { label: 'Annual Leave Used', value: 70, color: PRIMARY },
              { label: 'Profile Completion', value: 85, color: SUCCESS },
              { label: 'Goal Progress', value: 45, color: INFO },
            ].map(p => (
              <div key={p.label} className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{p.label}</span>
                  <span className="font-medium">{p.value}%</span>
                </div>
                <div className="h-2 rounded-full" style={{ backgroundColor: '#F3F4F6' }}>
                  <div className="h-2 rounded-full transition-all" style={{ width: `${p.value}%`, backgroundColor: p.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= CHECKBOX & RADIO =======
function CheckboxSection() {
  const [checks, setChecks] = useState({ annual: true, sick: false, casual: true, maternity: false });
  const [radio, setRadio] = useState('full');
  const [toggle, setToggle] = useState({ notif: true, weekly: false, payslip: true });
  return (
    <DocBlock
      title="Checkbox, Radio & Toggle"
      desc="Selection controls for forms, settings, and filters. Each has a distinct purpose."
      variants={['Checkbox single', 'Checkbox group', 'Radio group', 'Toggle/Switch', 'Indeterminate checkbox']}
      states={['Unchecked', 'Checked', 'Indeterminate', 'Disabled', 'Error']}
      dos={[
        'Use Checkbox for multiple independent selections',
        'Use Radio for mutually exclusive options',
        'Use Toggle for on/off settings with immediate effect',
        'Always show label beside the control',
        'Minimum tap target: 44x44px',
      ]}
      donts={[
        'Don\'t use radio for more than 6 options — use select',
        'Don\'t use toggle in forms (use checkbox) — only in settings',
        'Don\'t require double-confirmation for toggles',
      ]}
    >
      <div className="grid sm:grid-cols-3 gap-6">
        <div>
          <SectionLabel>Checkboxes</SectionLabel>
          <div className="space-y-3">
            {Object.entries(checks).map(([key, val]) => (
              <label key={key} className="flex items-center gap-3 cursor-pointer group">
                <div
                  className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border-2 transition-all"
                  style={{
                    backgroundColor: val ? PRIMARY : 'white',
                    borderColor: val ? PRIMARY : '#D1D5DB',
                  }}
                  onClick={() => setChecks(p => ({ ...p, [key]: !val }))}
                >
                  {val && <Check size={12} className="text-white" />}
                </div>
                <span className="text-sm text-gray-700 capitalize">{key} Leave</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Radio Buttons</SectionLabel>
          <div className="space-y-3">
            {[
              { val: 'full', label: 'Full Day' },
              { val: 'half_am', label: 'Half Day (AM)' },
              { val: 'half_pm', label: 'Half Day (PM)' },
              { val: 'quarter', label: 'Quarter Day' },
            ].map(r => (
              <label key={r.val} className="flex items-center gap-3 cursor-pointer" onClick={() => setRadio(r.val)}>
                <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all"
                  style={{ borderColor: radio === r.val ? PRIMARY : '#D1D5DB' }}>
                  {radio === r.val && <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PRIMARY }} />}
                </div>
                <span className="text-sm text-gray-700">{r.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>Toggles / Switches</SectionLabel>
          <div className="space-y-4">
            {Object.entries(toggle).map(([key, val]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-gray-700 capitalize">
                  {key === 'notif' ? 'Email Notifications' : key === 'weekly' ? 'Weekly Reports' : 'Payslip Alerts'}
                </span>
                <button
                  onClick={() => setToggle(p => ({ ...p, [key]: !val }))}
                  className="relative w-11 h-6 rounded-full transition-colors"
                  style={{ backgroundColor: val ? PRIMARY : '#D1D5DB' }}
                >
                  <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform"
                    style={{ transform: val ? 'translateX(20px)' : 'translateX(0)' }} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= STAR RATING =======
function StarRatingSection() {
  const [rating, setRating] = useState(3);
  const [hover, setHover] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  return (
    <DocBlock
      title="Star Rating"
      desc="Used in performance reviews, employee satisfaction surveys, and skill assessments."
      variants={['Interactive', 'Read-only display', 'Half-star', 'With label', 'Compact']}
      states={['Empty', 'Hover', 'Selected', 'Read-only', 'Disabled']}
      dos={[
        'Show the numeric value alongside stars',
        'Include a label describing what\'s being rated',
        'Allow clearing the rating (click on selected star to deselect)',
        'Provide context (1 = Poor, 5 = Excellent)',
      ]}
      donts={[
        'Don\'t use star ratings for binary yes/no questions',
        'Don\'t make stars too small (<20px) — hard to interact',
      ]}
    >
      <div className="space-y-6">
        <div>
          <SectionLabel>Interactive Rating</SectionLabel>
          <div className="bg-white rounded-xl border border-gray-100 p-5 inline-block">
            <p className="text-sm text-gray-600 mb-1">Rate your experience this quarter</p>
            <p className="text-xs text-gray-400 mb-4">1 = Needs Improvement · 5 = Exceptional</p>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map(i => (
                <button
                  key={i}
                  onMouseEnter={() => setHover(i)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => { setRating(i); setSubmitted(false); }}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={32}
                    fill={(hover || rating) >= i ? WARNING : 'transparent'}
                    style={{ color: (hover || rating) >= i ? WARNING : '#D1D5DB' }}
                  />
                </button>
              ))}
              <span className="ml-2 font-semibold text-gray-700">{rating}/5</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              {['', 'Needs Improvement', 'Below Average', 'Meets Expectations', 'Above Average', 'Exceptional'][rating]}
            </p>
            {!submitted && (
              <button
                onClick={() => setSubmitted(true)}
                className="mt-3 px-4 py-2 text-xs font-medium text-white rounded-lg"
                style={{ backgroundColor: PRIMARY }}
              >
                Submit Rating
              </button>
            )}
            {submitted && <p className="mt-3 text-xs font-medium" style={{ color: SUCCESS }}>✓ Rating submitted!</p>}
          </div>
        </div>

        <div>
          <SectionLabel>Read-only Display</SectionLabel>
          <div className="flex flex-wrap gap-6">
            {[
              { name: 'Communication', val: 4.2 },
              { name: 'Problem Solving', val: 3.8 },
              { name: 'Team Collaboration', val: 4.8 },
              { name: 'Leadership', val: 3.5 },
            ].map(r => (
              <div key={r.name} className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-36">{r.name}</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={14} fill={r.val >= i ? WARNING : 'transparent'} style={{ color: r.val >= i ? WARNING : '#E5E7EB' }} />
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-700">{r.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= DROPDOWN =======
function DropdownSection() {
  const [open1, setOpen1] = useState(false);
  const [val1, setVal1] = useState('');
  const [selected2, setSelected2] = useState<string[]>([]);
  const options = ['Engineering', 'Product', 'Design', 'HR', 'Finance', 'Operations', 'Sales'];
  return (
    <DocBlock
      title="Dropdown"
      desc="Compact selection for single and multi-select use cases in forms and filters."
      variants={['Single select', 'Multi-select', 'Searchable', 'Grouped options', 'With icons']}
      states={['Closed', 'Open', 'Selected', 'Disabled', 'Error', 'Loading']}
      dos={[
        'Use dropdown for 4+ options (fewer = radio/checkbox)',
        'Add search for 8+ options',
        'Show selected count for multi-select',
        'Group related options with dividers/headers',
      ]}
      donts={[
        'Don\'t use dropdown for navigation',
        'Don\'t use dropdown for 2-3 options — use radio buttons',
        'Don\'t let dropdown exceed viewport height',
      ]}
    >
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="relative">
          <SectionLabel>Single Select</SectionLabel>
          <button
            type="button"
            onClick={() => setOpen1(!open1)}
            className="w-full flex items-center justify-between px-3 py-2.5 border rounded-lg text-sm transition-all duration-150"
            style={{ borderColor: open1 ? PRIMARY : '#E5E7EB', color: val1 ? '#111827' : '#9CA3AF', backgroundColor: 'white', boxShadow: open1 ? `0 0 0 3px rgba(2,86,61,0.12)` : '0 0 0 0px rgba(2,86,61,0)' }}
          >
            <span className="truncate">{val1 || 'Select Department'}</span>
            <ChevronDown size={15} className={`shrink-0 ml-2 transition-transform duration-150 ${open1 ? 'rotate-180' : ''}`} style={{ color: '#9CA3AF' }} />
          </button>
          {open1 && (
            <div className="absolute top-full mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg z-20 overflow-hidden">
              {options.map(opt => (
                <button key={opt} onClick={() => { setVal1(opt); setOpen1(false); }}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-gray-50 text-left"
                  style={{ color: val1 === opt ? PRIMARY : '#374151' }}>
                  {opt}
                  {val1 === opt && <Check size={14} style={{ color: PRIMARY }} />}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <SectionLabel>Multi-select with search</SectionLabel>
          <div className="border rounded-xl overflow-hidden" style={{ borderColor: '#E5E7EB' }}>
            <div className="px-3 py-2 border-b border-gray-100">
              <div className="flex items-center gap-2 text-sm">
                <Search size={14} className="text-gray-400" />
                <span className="text-gray-400">Search departments...</span>
              </div>
            </div>
            <div className="max-h-40 overflow-y-auto">
              {options.map(opt => (
                <button key={opt}
                  onClick={() => setSelected2(p => p.includes(opt) ? p.filter(x => x !== opt) : [...p, opt])}
                  className="w-full flex items-center gap-3 px-3 py-2 text-sm hover:bg-gray-50 text-left">
                  <div className="w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all"
                    style={{ backgroundColor: selected2.includes(opt) ? PRIMARY : 'white', borderColor: selected2.includes(opt) ? PRIMARY : '#D1D5DB' }}>
                    {selected2.includes(opt) && <Check size={10} className="text-white" />}
                  </div>
                  {opt}
                </button>
              ))}
            </div>
            {selected2.length > 0 && (
              <div className="px-3 py-2 border-t border-gray-100 text-xs" style={{ color: PRIMARY }}>
                {selected2.length} selected
              </div>
            )}
          </div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= FILE UPLOADER =======
function FileUploaderSection() {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState([
    { name: 'offer_letter.pdf', size: '2.4 MB', type: 'pdf', status: 'done' },
    { name: 'id_proof.jpg', size: '1.1 MB', type: 'image', status: 'uploading' },
  ]);
  return (
    <DocBlock
      title="File Uploader"
      desc="For HR documents, ID proofs, payslips, and bulk imports. Drag-and-drop with preview."
      variants={['Drag & drop zone', 'Button trigger', 'Multi-file', 'With progress', 'Image preview']}
      states={['Idle', 'Drag-over', 'Uploading', 'Success', 'Error']}
      dos={[
        'Show accepted file types and max size upfront',
        'Show upload progress for files > 1MB',
        'Allow drag-and-drop and click-to-browse',
        'Show file preview for images/PDFs',
        'Allow removing uploaded files',
      ]}
      donts={[
        'Don\'t accept all file types silently — validate before upload',
        'Don\'t upload without size limit — show max file size',
        'Don\'t block UI during upload — show progress in background',
      ]}
    >
      <div className="space-y-4">
        <div
          onDragEnter={() => setDragging(true)}
          onDragLeave={() => setDragging(false)}
          onDrop={() => setDragging(false)}
          onDragOver={e => e.preventDefault()}
          className="border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer"
          style={{
            borderColor: dragging ? PRIMARY : '#D1D5DB',
            backgroundColor: dragging ? '#F0FAF5' : '#F8FAFB',
          }}
        >
          <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ backgroundColor: '#F0FAF5', color: PRIMARY }}>
            <Upload size={24} />
          </div>
          <p className="font-medium text-gray-700 text-sm mb-1">Drag & drop files here, or <span style={{ color: PRIMARY }}>browse</span></p>
          <p className="text-xs text-gray-400">PDF, JPG, PNG · Max 10MB per file · Up to 5 files</p>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            {files.map(f => (
              <div key={f.name} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-gray-100">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: f.type === 'pdf' ? '#FEF3F2' : '#EEF6FF', color: f.type === 'pdf' ? ERROR : INFO }}>
                  {f.type === 'pdf' ? 'PDF' : 'IMG'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">{f.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-gray-400">{f.size}</p>
                    {f.status === 'uploading' && (
                      <div className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: '#F3F4F6', maxWidth: 100 }}>
                        <div className="h-1.5 rounded-full animate-pulse" style={{ width: '60%', backgroundColor: PRIMARY }} />
                      </div>
                    )}
                    {f.status === 'done' && <span className="text-xs" style={{ color: SUCCESS }}>✓ Uploaded</span>}
                  </div>
                </div>
                <button className="p-1.5 rounded hover:bg-gray-100 text-gray-400 hover:text-red-500 transition-colors" onClick={() => setFiles(p => p.filter(x => x.name !== f.name))}>
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </DocBlock>
  );
}

// ======= OVERFLOW MENU =======
function OverflowSection() {
  const [open, setOpen] = useState<number | null>(null);
  const menuItems = [
    { icon: <Eye size={15} />, label: 'View Details' },
    { icon: <Edit size={15} />, label: 'Edit Record' },
    { icon: <Download size={15} />, label: 'Download Report' },
    { icon: <Mail size={15} />, label: 'Send Email' },
    null,
    { icon: <Trash2 size={15} />, label: 'Delete', danger: true },
  ];
  return (
    <DocBlock
      title="Overflow Menu (3-dot)"
      desc="Secondary actions that don't warrant dedicated buttons. Used in table rows and cards."
      variants={['Dropdown style', 'Context menu', 'Icon-only', 'With dividers']}
      states={['Closed', 'Open', 'Item hover', 'Disabled item']}
      dos={[
        'Put destructive actions at the bottom with a divider',
        'Limit to 5-7 items — if more, reconsider the IA',
        'Use icons to aid scanability',
        'Close on click outside and on item selection',
      ]}
      donts={[
        'Don\'t hide primary actions in overflow menus',
        'Don\'t use overflow menu as a replacement for toolbars',
      ]}
    >
      <div className="flex items-start gap-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="relative">
            <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ backgroundColor: PRIMARY }}>
                {['PS', 'RM', 'SN'][i - 1]}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">{['Priya Sharma', 'Rahul Mehta', 'Sneha N.'][i - 1]}</p>
                <p className="text-xs text-gray-400">Active</p>
              </div>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 ml-2"
              >
                <MoreHorizontal size={16} />
              </button>
            </div>
            {open === i && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setOpen(null)} />
                <div className="absolute right-0 mt-1 w-44 bg-white rounded-xl border border-gray-200 shadow-lg z-20 overflow-hidden py-1">
                  {menuItems.map((item, j) =>
                    item === null ? (
                      <div key={j} className="my-1 border-t border-gray-100" />
                    ) : (
                      <button key={j} onClick={() => setOpen(null)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-gray-50 transition-colors text-left"
                        style={{ color: item.danger ? ERROR : '#374151' }}>
                        <span style={{ color: item.danger ? ERROR : '#9CA3AF' }}>{item.icon}</span>
                        {item.label}
                      </button>
                    )
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </DocBlock>
  );
}

// ======= TOOLTIP =======
function TooltipSection() {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const tooltips = [
    { id: 'top', label: 'Top tooltip', pos: 'top', text: 'Appears above the element' },
    { id: 'right', label: 'Right tooltip', pos: 'right', text: 'Appears to the right' },
    { id: 'bottom', label: 'Bottom tooltip', pos: 'bottom', text: 'Appears below the element' },
  ];
  return (
    <DocBlock
      title="Tooltip"
      desc="Contextual help for icons, truncated text, and UI elements. Never replace labels with tooltips."
      variants={['Default (dark)', 'Light', 'Rich tooltip (with title)', 'Truncation tooltip', 'Help icon tooltip']}
      states={['Hidden', 'Visible (hover/focus)']}
      dos={[
        'Show tooltip on hover AND focus (keyboard accessible)',
        'Keep tooltip text under 80 characters',
        'Use for icon-only buttons to explain their action',
        'Show tooltip on truncated text to reveal full content',
      ]}
      donts={[
        'Don\'t put clickable content inside tooltips — use popover',
        'Don\'t use tooltips as the only source of critical info',
        'Don\'t show tooltips on mobile (no hover state)',
      ]}
    >
      <div className="flex flex-wrap gap-4">
        {tooltips.map(t => (
          <div key={t.id} className="relative">
            <button
              onMouseEnter={() => setActiveTooltip(t.id)}
              onMouseLeave={() => setActiveTooltip(null)}
              className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              {t.label}
            </button>
            {activeTooltip === t.id && (
              <div className="absolute z-20 px-3 py-2 text-xs text-white rounded-lg whitespace-nowrap shadow-lg"
                style={{
                  backgroundColor: '#111827',
                  bottom: t.pos === 'top' ? 'calc(100% + 8px)' : 'auto',
                  top: t.pos === 'bottom' ? 'calc(100% + 8px)' : t.pos === 'right' ? '50%' : 'auto',
                  left: t.pos === 'right' ? 'calc(100% + 8px)' : '50%',
                  transform: t.pos === 'right' ? 'translateY(-50%)' : 'translateX(-50%)',
                }}>
                {t.text}
              </div>
            )}
          </div>
        ))}
        <div className="relative">
          <button
            onMouseEnter={() => setActiveTooltip('help')}
            onMouseLeave={() => setActiveTooltip(null)}
            className="w-8 h-8 rounded-full flex items-center justify-center border border-gray-200 text-gray-400 hover:text-gray-600"
          >
            <HelpCircle size={16} />
          </button>
          {activeTooltip === 'help' && (
            <div className="absolute z-20 bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white rounded-lg p-3 shadow-lg w-52">
              <p className="font-semibold text-xs mb-1">Annual Leave Balance</p>
              <p className="text-xs text-gray-300">Includes earned leave, carry-forward from 2025, and any special allocation.</p>
            </div>
          )}
        </div>
      </div>
    </DocBlock>
  );
}

// ======= BREADCRUMBS =======
function BreadcrumbsSection() {
  return (
    <DocBlock
      title="Breadcrumbs"
      desc="Navigation trail for deep page hierarchies. Essential for multi-level HR module navigation."
      variants={['Default', 'With icons', 'Collapsed (long paths)', 'On dark bg']}
      dos={[
        'Show current page as last item (non-clickable)',
        'Collapse middle items for paths deeper than 5 levels',
        'Use "/" or ">" as separator — be consistent',
        'Include Home as first item for top-level pages',
      ]}
      donts={[
        'Don\'t use breadcrumbs for flat navigation',
        'Don\'t make breadcrumbs the primary navigation',
      ]}
    >
      <div className="space-y-4">
        {[
          ['Home', 'HR Modules', 'Leave Management', 'Apply Leave'],
          ['Dashboard', 'Employees', 'Priya Sharma', 'Performance'],
          ['Home', 'Payroll', 'December 2025'],
        ].map((crumbs, i) => (
          <div key={i} className="flex items-center gap-1.5 flex-wrap">
            {crumbs.map((crumb, j) => (
              <span key={j} className="flex items-center gap-1.5">
                {j > 0 && <ChevronRight size={13} className="text-gray-300" />}
                <span
                  className={`text-sm ${j === crumbs.length - 1 ? 'font-medium text-gray-900' : 'text-gray-400 hover:text-gray-600 cursor-pointer'}`}
                  style={j === crumbs.length - 1 ? { color: '#111827' } : { color: '#9CA3AF' }}
                >
                  {crumb}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </DocBlock>
  );
}

// ======= FILTER =======
function FiltersSection() {
  const [quickFilters, setQuickFilters] = useState(['Active']);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const all = ['Active', 'On Leave', 'Inactive', 'Probation', 'Remote'];
  return (
    <DocBlock
      title="Filters"
      desc="Help users narrow down large HR data sets. Quick filters for common needs, advanced for power users."
      variants={['Quick filter chips', 'Advanced filter panel', 'Filter by date range', 'Search + filter combo']}
      dos={[
        'Show quick filters for the 5 most common filter needs',
        'Show active filter count on advanced filter toggle',
        'Allow clearing all filters with one click',
        'Persist filters across browser sessions for dashboards',
      ]}
      donts={[
        'Don\'t hide important filter options behind too many clicks',
        'Don\'t apply filters automatically on every keystroke for expensive queries',
      ]}
    >
      <div className="space-y-4">
        <div>
          <SectionLabel>Quick Filters</SectionLabel>
          <div className="flex flex-wrap gap-2">
            {all.map(f => {
              const active = quickFilters.includes(f);
              return (
                <button
                  key={f}
                  onClick={() => setQuickFilters(p => active ? p.filter(x => x !== f) : [...p, f])}
                  className="px-3 py-1.5 rounded-full text-xs font-medium border transition-all"
                  style={{
                    backgroundColor: active ? '#F0FAF5' : 'white',
                    borderColor: active ? PRIMARY : '#E5E7EB',
                    color: active ? PRIMARY : '#6B7280',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            <Filter size={14} /> Advanced Filters {quickFilters.length > 0 && `(${quickFilters.length})`}
          </button>
        </div>

        {showAdvanced && (
          <div className="bg-white border border-gray-100 rounded-xl p-4 space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              {['Department', 'Location', 'Employment Type'].map(f => (
                <div key={f} className="space-y-1.5">
                  <label className="text-xs font-medium text-gray-500">{f}</label>
                  <select className="w-full rounded-lg px-3 py-2 text-sm border border-gray-200 outline-none bg-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    <option>All {f}s</option>
                  </select>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-gray-100">
              <button className="text-xs text-gray-400 hover:text-gray-600" onClick={() => setQuickFilters([])}>Clear all filters</button>
              <button className="px-4 py-2 text-xs font-medium text-white rounded-lg" style={{ backgroundColor: PRIMARY }}>Apply Filters</button>
            </div>
          </div>
        )}
      </div>
    </DocBlock>
  );
}

// ======= SETTINGS LIST =======
function SettingsSection() {
  const [settings, setSettings] = useState({
    leaveNotif: true, payNotif: true, reviewNotif: false,
    twoFA: true, sessionTimeout: false, loginAlerts: true,
  });
  return (
    <DocBlock
      title="Settings List"
      desc="Structured list of preferences, toggles, and configurations. Common in HR profile and admin settings."
      variants={['Toggle list', 'Link list', 'Grouped list', 'Danger zone section']}
      dos={[
        'Group settings by category with clear headers',
        'Show current state before the toggle',
        'Provide brief description for each setting',
        'Separate destructive settings in a "Danger Zone" section',
      ]}
      donts={['Don\'t mix too many setting types in one group', 'Don\'t hide important settings deep in menus']}
    >
      <div className="space-y-6">
        {[
          {
            group: 'Notifications', icon: <Bell size={16} />, items: [
              { key: 'leaveNotif', label: 'Leave Approvals', desc: 'Get notified when your leave is approved or rejected' },
              { key: 'payNotif', label: 'Payroll Processed', desc: 'Monthly notification when salary is credited' },
              { key: 'reviewNotif', label: 'Performance Reviews', desc: 'Reminders for upcoming review cycles' },
            ]
          },
          {
            group: 'Security', icon: <Lock size={16} />, items: [
              { key: 'twoFA', label: 'Two-Factor Authentication', desc: 'Add extra security to your account' },
              { key: 'sessionTimeout', label: 'Auto Session Timeout', desc: 'Log out after 30 minutes of inactivity' },
              { key: 'loginAlerts', label: 'New Login Alerts', desc: 'Email me when a new device logs in' },
            ]
          },
        ].map(g => (
          <div key={g.group} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3 border-b border-gray-100" style={{ backgroundColor: '#F8FAFB' }}>
              <span style={{ color: '#9CA3AF' }}>{g.icon}</span>
              <p className="font-semibold text-sm text-gray-700">{g.group}</p>
            </div>
            <div className="divide-y divide-gray-50">
              {g.items.map(item => (
                <div key={item.key} className="flex items-center justify-between px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{item.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setSettings(p => ({ ...p, [item.key]: !p[item.key as keyof typeof p] }))}
                    className="relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ml-4"
                    style={{ backgroundColor: settings[item.key as keyof typeof settings] ? PRIMARY : '#D1D5DB' }}
                  >
                    <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform"
                      style={{ transform: settings[item.key as keyof typeof settings] ? 'translateX(20px)' : 'translateX(0)' }} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DocBlock>
  );
}

// ======= MENU =======
function MenuSection() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Home size={17} /> },
    { id: 'employees', label: 'Employees', icon: <Users size={17} />, badge: '247' },
    { id: 'leave', label: 'Leave Management', icon: <Calendar size={17} />, badge: '7' },
    { id: 'payroll', label: 'Payroll', icon: <FileText size={17} /> },
    { id: 'performance', label: 'Performance', icon: <BarChart2 size={17} /> },
    { id: 'recruitment', label: 'Recruitment', icon: <Briefcase size={17} />, badge: '3' },
    { id: 'settings', label: 'Settings', icon: <Settings size={17} /> },
  ];
  return (
    <DocBlock
      title="Menu & Navigation"
      desc="Sidebar navigation is the backbone of HRMS navigation. Consistent, clear, never overwhelming."
      variants={['Sidebar (collapsed/expanded)', 'Top navigation bar', 'Dropdown mega menu', 'Context menu']}
      states={['Default', 'Active', 'Hover', 'Collapsed', 'With badge']}
      dos={[
        'Group menu items by workflow, not department',
        'Show notification badges only for actionable items',
        'Active item should be visually clear from 3+ feet away',
        'Collapse sidebar to icon-only mode on small screens',
      ]}
      donts={[
        'Don\'t have more than 8 top-level navigation items',
        'Don\'t use cryptic icons without labels (except in collapsed mode)',
        'Don\'t nest navigation more than 2 levels deep',
      ]}
    >
      <div className="flex gap-4 h-64">
        <div className="w-56 rounded-xl overflow-hidden flex flex-col" style={{ backgroundColor: PRIMARY }}>
          <div className="px-3 py-3 border-b border-white/10">
            <p className="text-white/50 text-xs font-medium uppercase tracking-wider">Main Menu</p>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveNav(item.id)}
                className="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg mb-0.5 text-left transition-all"
                style={{
                  backgroundColor: activeNav === item.id ? 'rgba(255,255,255,0.2)' : 'transparent',
                  color: activeNav === item.id ? 'white' : 'rgba(255,255,255,0.6)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: 'white' }}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-white rounded-xl border border-gray-100 flex items-center justify-center">
          <p className="text-sm text-gray-400">
            <span className="font-medium text-gray-600">{navItems.find(n => n.id === activeNav)?.label}</span> content area
          </p>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= CALENDAR =======
function CalendarSection() {
  const [selected, setSelected] = useState(new Date(2026, 4, 15));
  const today = new Date(2026, 4, 4);
  const daysInMonth = 31;
  const firstDay = new Date(2026, 4, 1).getDay();
  const leavedays = [7, 8, 9, 14, 25, 26];
  const holidays = [1, 18];
  return (
    <DocBlock
      title="Calendar Input"
      desc="Date selection for leave requests, joining dates, and scheduling. Clear, accessible, contextual."
      variants={['Single date picker', 'Date range picker', 'Month/Year picker', 'Inline calendar', 'With event markers']}
      states={['Default', 'Date selected', 'Range selected', 'Disabled dates', 'Loading']}
      dos={[
        'Show holidays and leave days on the calendar',
        'Disable past dates for future-only selections',
        'Show date range length (e.g., "5 business days selected")',
        'Support keyboard navigation (arrows, Enter, Escape)',
      ]}
      donts={[
        'Don\'t force users to type dates — always provide a picker',
        'Don\'t show months and years that aren\'t selectable',
      ]}
    >
      <div className="inline-block bg-white rounded-2xl border border-gray-100 shadow-sm p-4" style={{ minWidth: 280 }}>
        <div className="flex items-center justify-between mb-4">
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><ChevronLeft size={16} /></button>
          <p className="font-semibold text-gray-800 text-sm">May 2026</p>
          <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><ChevronRight size={16} /></button>
        </div>
        <div className="grid grid-cols-7 mb-2">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
            <div key={d} className="text-center text-xs text-gray-400 py-1">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-1">
          {Array.from({ length: firstDay }).map((_, i) => <div key={`e${i}`} />)}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isSelected = selected.getDate() === day;
            const isToday = today.getDate() === day;
            const isLeave = leavedays.includes(day);
            const isHoliday = holidays.includes(day);
            return (
              <button
                key={day}
                onClick={() => setSelected(new Date(2026, 4, day))}
                className="relative flex flex-col items-center py-1.5 rounded-lg text-xs transition-all hover:bg-gray-50"
                style={{
                  backgroundColor: isSelected ? PRIMARY : 'transparent',
                  color: isSelected ? 'white' : isHoliday ? ERROR : isToday ? PRIMARY : '#374151',
                  fontWeight: isSelected || isToday ? 600 : 400,
                }}
              >
                {day}
                {isLeave && !isSelected && <div className="w-1 h-1 rounded-full mt-0.5" style={{ backgroundColor: WARNING }} />}
                {isHoliday && !isSelected && <div className="w-1 h-1 rounded-full mt-0.5" style={{ backgroundColor: ERROR }} />}
              </button>
            );
          })}
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center gap-3 text-xs text-gray-400">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: WARNING }} />On Leave</div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full" style={{ backgroundColor: ERROR }} />Holiday</div>
        </div>
      </div>
    </DocBlock>
  );
}

// ======= MAIN COMPONENT =======
export function ComponentsPage() {
  const { component = 'buttons' } = useParams();

  const renderComponent = () => {
    switch (component) {
      case 'buttons': return <ButtonsSection />;
      case 'forms': return <FormsSection />;
      case 'table': return <TableSection />;
      case 'cards': return <CardsSection />;
      case 'badges': return <BadgesSection />;
      case 'accordion': return <AccordionSection />;
      case 'avatar': return <AvatarSection />;
      case 'dialog': return <DialogSection />;
      case 'notification': return <NotificationSection />;
      case 'stepper': return <StepperSection />;
      case 'tabs': return <TabsSection />;
      case 'loader': return <LoaderSection />;
      case 'checkbox': return <CheckboxSection />;
      case 'starrating': return <StarRatingSection />;
      case 'dropdown': return <DropdownSection />;
      case 'fileuploader': return <FileUploaderSection />;
      case 'overflow': return <OverflowSection />;
      case 'tooltip': return <TooltipSection />;
      case 'breadcrumbs': return <BreadcrumbsSection />;
      case 'filters': return <FiltersSection />;
      case 'settings': return <SettingsSection />;
      case 'menu': return <MenuSection />;
      case 'calendar': return <CalendarSection />;
      case 'toggle': return <CheckboxSection />;
      default: return (
        <div className="text-center py-20">
          <p className="text-gray-400">Component not found</p>
        </div>
      );
    }
  };

  return (
    <div className="p-8" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {renderComponent()}
    </div>
  );
}
