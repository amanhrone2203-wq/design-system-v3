import { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router';
import {
  Home, Layers, Package, Lightbulb, ChevronDown, ChevronRight,
  Menu, X, Palette, Type, Grid3x3, BoxSelect, Minus, Smile,
  SquareStack, User, Sliders, ChevronsRight, Circle, LayoutGrid,
  CalendarDays, CheckSquare, MessageSquare,
  Upload, Filter, Megaphone, List, Loader2, Navigation, Bell,
  MoreHorizontal, Settings, Star, StepForward, Table2,
  ToggleLeft, Info, Search, ArrowUpDown, FileText,
} from 'lucide-react';

const PRIMARY = '#02563D';
const PRIMARY_DARK = '#013A29';

interface NavGroup {
  id: string;
  label: string;
  icon: React.ReactNode;
  type: 'link' | 'group';
  path?: string;
  children?: NavChild[];
}
interface NavChild {
  id: string;
  label: string;
  path: string;
}

const foundationItems: NavChild[] = [
  { id: 'colors', label: 'Color System', path: '/foundations/colors' },
  { id: 'typography', label: 'Typography', path: '/foundations/typography' },
  { id: 'spacing', label: 'Spacing System', path: '/foundations/spacing' },
  { id: 'grid', label: 'Grid System', path: '/foundations/grid' },
  { id: 'elevation', label: 'Elevation', path: '/foundations/elevation' },
  { id: 'borders', label: 'Borders & Radius', path: '/foundations/borders' },
  { id: 'iconography', label: 'Iconography', path: '/foundations/iconography' },
];

const componentItems: NavChild[] = [
  { id: 'accordion', label: 'Accordion', path: '/components/accordion' },
  { id: 'avatar', label: 'Avatar', path: '/components/avatar' },
  { id: 'badges', label: 'Badge & Chips', path: '/components/badges' },
  { id: 'breadcrumbs', label: 'Breadcrumbs', path: '/components/breadcrumbs' },
  { id: 'buttons', label: 'Buttons', path: '/components/buttons' },
  { id: 'calendar', label: 'Calendar', path: '/components/calendar' },
  { id: 'cards', label: 'Cards', path: '/components/cards' },
  { id: 'checkbox', label: 'Checkbox & Radio', path: '/components/checkbox' },
  { id: 'dialog', label: 'Dialog & Modal', path: '/components/dialog' },
  { id: 'dropdown', label: 'Dropdown', path: '/components/dropdown' },
  { id: 'fileuploader', label: 'File Uploader', path: '/components/fileuploader' },
  { id: 'filters', label: 'Filters', path: '/components/filters' },
  { id: 'forms', label: 'Forms & Inputs', path: '/components/forms' },
  { id: 'loader', label: 'Loader', path: '/components/loader' },
  { id: 'menu', label: 'Menu & Navigation', path: '/components/menu' },
  { id: 'notification', label: 'Notification', path: '/components/notification' },
  { id: 'overflow', label: 'Overflow Menu', path: '/components/overflow' },
  { id: 'settings', label: 'Settings List', path: '/components/settings' },
  { id: 'starrating', label: 'Star Rating', path: '/components/starrating' },
  { id: 'stepper', label: 'Stepper', path: '/components/stepper' },
  { id: 'table', label: 'Table', path: '/components/table' },
  { id: 'tabs', label: 'Tabs', path: '/components/tabs' },
  { id: 'toggle', label: 'Toggle & Switch', path: '/components/toggle' },
  { id: 'tooltip', label: 'Tooltip', path: '/components/tooltip' },
];

const navGroups: NavGroup[] = [
  { id: 'overview', label: 'Overview', icon: <Home size={16} />, type: 'link', path: '/overview' },
  {
    id: 'foundations', label: 'Foundations', icon: <Layers size={16} />, type: 'group',
    children: foundationItems,
  },
  {
    id: 'components', label: 'Components', icon: <Package size={16} />, type: 'group',
    children: componentItems,
  },
  { id: 'ux', label: 'UX Guidelines', icon: <Lightbulb size={16} />, type: 'link', path: '/ux-guidelines' },
];

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    foundations: true,
    components: true,
  });
  const [search, setSearch] = useState('');

  const toggleGroup = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const isActive = (path: string) => location.pathname === path;
  const isGroupActive = (children?: NavChild[]) =>
    children?.some(c => location.pathname === c.path);

  const filteredComponents = search
    ? componentItems.filter(c => c.label.toLowerCase().includes(search.toLowerCase()))
    : componentItems;

  const filteredFoundations = search
    ? foundationItems.filter(c => c.label.toLowerCase().includes(search.toLowerCase()))
    : foundationItems;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 lg:relative lg:z-auto
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          ${sidebarOpen ? 'w-64' : 'w-0 lg:w-16'}`}
        style={{ backgroundColor: PRIMARY }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <span style={{ color: PRIMARY, fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="font-bold text-sm">HR</span>
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }} className="text-white font-semibold text-sm leading-tight">HROne</div>
              <div className="text-white/50 text-xs">Design System v2.0</div>
            </div>
          )}
        </div>

        {/* Search */}
        {sidebarOpen && (
          <div className="px-3 pt-3 pb-1">
            <div className="relative">
              <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full bg-white/10 text-white placeholder-white/40 text-xs rounded-md pl-8 pr-3 py-2 border border-white/10 outline-none focus:border-white/30"
              />
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-2 px-2 scrollbar-hide">
          {navGroups.map(group => {
            if (group.type === 'link') {
              return (
                <NavLink
                  key={group.id}
                  to={group.path!}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg mb-0.5 text-sm transition-all cursor-pointer
                    ${isActive(group.path!) ? 'bg-white/20 text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                >
                  {group.icon}
                  {sidebarOpen && <span>{group.label}</span>}
                </NavLink>
              );
            }

            const isOpen = expanded[group.id];
            const isAnyChildActive = isGroupActive(group.children);
            const showChildren = search ? true : isOpen;
            const children = group.id === 'foundations' ? filteredFoundations : filteredComponents;

            return (
              <div key={group.id} className="mb-1">
                <button
                  onClick={() => toggleGroup(group.id)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-sm transition-all
                    ${isAnyChildActive ? 'text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`}
                >
                  <div className="flex items-center gap-3">
                    {group.icon}
                    {sidebarOpen && <span className="font-medium">{group.label}</span>}
                  </div>
                  {sidebarOpen && (
                    <span className="text-white/40">
                      {isOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                    </span>
                  )}
                </button>

                {sidebarOpen && showChildren && (
                  <div className="ml-2 pl-3 border-l border-white/10 mt-0.5 space-y-0.5">
                    {children.map(child => (
                      <NavLink
                        key={child.id}
                        to={child.path}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center px-2 py-1.5 rounded-md text-xs transition-all cursor-pointer
                          ${isActive(child.path) ? 'bg-white/20 text-white font-medium' : 'text-white/60 hover:bg-white/10 hover:text-white'}`}
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="px-4 py-3 border-t border-white/10">
            <div className="text-white/40 text-xs">© 2026 HROne Design Team</div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-14 bg-white border-b border-gray-100 flex items-center px-4 gap-4 flex-shrink-0">
          <button
            onClick={() => { setSidebarOpen(!sidebarOpen); setMobileOpen(!mobileOpen); }}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <Menu size={18} />
          </button>

          <div className="flex items-center gap-2 text-xs text-gray-400">
            {location.pathname.split('/').filter(Boolean).map((segment, i, arr) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <ChevronRight size={12} />}
                <span className={i === arr.length - 1 ? 'text-gray-700 font-medium capitalize' : 'capitalize'}>
                  {segment}
                </span>
              </span>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div
              className="text-xs font-medium px-2.5 py-1 rounded-full"
              style={{ backgroundColor: '#F0FAF5', color: PRIMARY }}
            >
              v2.0.0
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold" style={{ backgroundColor: PRIMARY }}>
              DS
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}