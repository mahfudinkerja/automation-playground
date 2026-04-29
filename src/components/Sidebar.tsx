import { Link, useLocation } from 'react-router-dom';
import { Home, LogIn, FileText, Activity, Table, Layers, MousePointer2, Upload, AppWindow, Ghost, ExternalLink, Keyboard as KeyboardIcon, ArrowDownToLine, MapPin, Database, PenTool, Bell, Network as NetworkIcon, MousePointerClick, SlidersHorizontal, ClipboardCopy, Save, Calendar, Unplug, Tags, Download, Edit, Video, MessageSquare, ListOrdered, Gamepad2, ShieldAlert, CheckCircle2, Circle, KeyRound, PieChart, ArrowUpDown, EyeOff, Wand2, Clock4, CreditCard, MessageCircleWarning, Hourglass, RectangleEllipsis, MousePointer, BoxSelect, Camera, Eye, Pointer, Cpu, Loader, Globe, Bot, RefreshCw, Search } from 'lucide-react';
import clsx from 'clsx';
import { useTestStatus } from '../contexts/TestStatusContext';

export const navGroups = [
  {
    category: 'Core',
    items: [
      { path: '/', label: 'Dashboard', icon: Home },
      { path: '/master', label: 'Master Menu', icon: ListOrdered },
    ]
  },
  {
    category: 'Basics & Forms',
    items: [
      { path: '/login', label: 'Login Simulation', icon: LogIn },
      { path: '/forms', label: 'Web Forms', icon: FileText },
      { path: '/payment', label: 'Payment Forms', icon: CreditCard },
      { path: '/masked-inputs', label: 'Masked Passwords', icon: RectangleEllipsis },
      { path: '/captcha', label: 'Multi-Layer CAPTCHA', icon: Bot },
      { path: '/tags', label: 'Multi-Select Tags', icon: Tags },
      { path: '/wizard', label: 'Multi-Step Wizard', icon: Wand2 },
      { path: '/otp', label: 'OTP / 2FA Inputs', icon: KeyRound },
      { path: '/date-pickers', label: 'Date Pickers', icon: Calendar },
    ]
  },
  {
    category: 'Advanced Interactions',
    items: [
      { path: '/hover', label: 'Hover & Tooltips', icon: Ghost },
      { path: '/clicks', label: 'Advanced Clicks', icon: MousePointerClick },
      { path: '/context-menu', label: 'Context & Double Clicks', icon: Pointer },
      { path: '/drag-and-drop', label: 'Drag and Drop', icon: MousePointer2 },
      { path: '/sortable', label: 'Sortable Lists', icon: ArrowUpDown },
      { path: '/sliders', label: 'Sliders & Ranges', icon: SlidersHorizontal },
      { path: '/heatmap', label: 'Cursor Heatmap', icon: MousePointer },
      { path: '/keyboard', label: 'Keyboard Events', icon: KeyboardIcon },
    ]
  },
  {
    category: 'DOM & Context',
    items: [
      { path: '/dynamic', label: 'Dynamic Elements', icon: Activity },
      { path: '/shadow-dom', label: 'Shadow DOM & Iframe', icon: AppWindow },
      { path: '/nested-shadow', label: 'Nested Closed DOM', icon: BoxSelect },
      { path: '/cross-origin-iframe', label: 'Cross-Origin Iframes', icon: Globe },
      { path: '/table', label: 'Data Table', icon: Table },
      { path: '/virtual-list', label: 'Virtual Lists', icon: ListOrdered },
      { path: '/infinite-scroll', label: 'Infinite Scroll', icon: ArrowDownToLine },
      { path: '/intersection', label: 'Intersection Lazy', icon: Eye },
      { path: '/mutation-observer', label: 'Silent DOM Mutations', icon: Search },
      { path: '/canvas', label: 'Canvas Drawing', icon: PenTool },
      { path: '/charts', label: 'SVG Charts', icon: PieChart },
      { path: '/game', label: 'Reaction Game', icon: Gamepad2 },
    ]
  },
  {
    category: 'Network & Async',
    items: [
      { path: '/network', label: 'Network Intercepts', icon: NetworkIcon },
      { path: '/file-upload', label: 'File Upload', icon: Upload },
      { path: '/downloads', label: 'File Downloads', icon: Download },
      { path: '/autosave', label: 'Autosave Debounce', icon: Save },
      { path: '/timeout', label: 'Session Timeouts', icon: Hourglass },
      { path: '/websockets', label: 'WebSockets Chat', icon: MessageSquare },
      { path: '/web-worker', label: 'Background Web Worker', icon: Cpu },
      { path: '/clock', label: 'Mocking Time', icon: Clock4 },
    ]
  },
  {
    category: 'Browser Engine',
    items: [
      { path: '/popups', label: 'Popups & Windows', icon: ExternalLink },
      { path: '/dialogs', label: 'Native Dialogs', icon: MessageCircleWarning },
      { path: '/usermedia', label: 'Webcam & Microphone', icon: Camera },
      { path: '/geolocation', label: 'Geolocation API', icon: MapPin },
      { path: '/permissions', label: 'Browser Permissions', icon: ShieldAlert },
      { path: '/storage', label: 'Web Storage', icon: Database },
      { path: '/clipboard', label: 'Clipboard Access', icon: ClipboardCopy },
      { path: '/toasts', label: 'Toasts & Notifications', icon: Bell },
    ]
  },
  {
    category: 'Edge Cases',
    items: [
      { path: '/broken', label: 'Broken Resources', icon: Unplug },
      { path: '/a11y', label: 'Accessibility (a11y)', icon: EyeOff },
      { path: '/editor', label: 'WYSIWYG Editor', icon: Edit },
      { path: '/stale-elements', label: 'Stale Component Renders', icon: RefreshCw },
      { path: '/animations', label: 'Infinite CSS Animations', icon: Loader },
      { path: '/media', label: 'HTML5 Media Player', icon: Video },
      { path: '/overlays', label: 'Overlays & Modals', icon: Layers },
    ]
  }
];

export default function Sidebar() {
  const location = useLocation();
  const { statusMap } = useTestStatus();

  return (
    <div className="w-[420px] bg-slate-900 border-r border-slate-200 text-white flex flex-col shrink-0">
      <div className="p-6 border-b border-slate-800 shrink-0">
        <h1 className="text-xl font-bold text-indigo-400" data-testid="app-title">QA Playground</h1>
        <p className="text-xs text-slate-400 mt-1">Automation Testing Env</p>
      </div>
      
      <nav className="flex-1 overflow-y-auto w-full scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-900">
        <div className="py-6 space-y-8">
          {navGroups.map((group) => (
            <div key={group.category} className="px-4">
              <h3 className="px-2 mb-3 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                 {group.category}
              </h3>
              <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  const isTested = statusMap[item.path];
                  
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                      className={clsx(
                        'flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors',
                        isActive
                          ? 'bg-indigo-600 text-white'
                          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                      )}
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <Icon size={14} className="shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      {item.path !== '/' && (
                        <div data-testid={`nav-status-${item.path.substring(1)}`} className="ml-2 shrink-0">
                          {isTested ? (
                            <CheckCircle2 size={14} className="text-emerald-400 drop-shadow-sm" />
                          ) : (
                            <Circle size={14} className="text-slate-600 opacity-50" />
                          )}
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 flex justify-between items-center shrink-0">
        <span>v1.0.0</span>
        <span>Created by <strong className="text-indigo-400 font-bold">Mahfud</strong></span>
      </div>
    </div>
  );
}
