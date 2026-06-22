import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/slices/authSlice';
import {
  LayoutDashboard,
  Lightbulb,
  FileText,
  BarChart3,
  Users,
  Target,
  TrendingUp,
  BookOpen,
  Settings,
  LogOut,
  Zap,
} from 'lucide-react';

export default function Sidebar({ isOpen }) {
  const location = useLocation();
  const dispatch = useDispatch();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/startup/setup', icon: Lightbulb, label: 'My Startup' },
    { path: '/business-plan', icon: FileText, label: 'Business Plan' },
    { path: '/market-research', icon: BarChart3, label: 'Market Research' },
    { path: '/competitors', icon: Target, label: 'Competitors' },
    { path: '/pitch-deck', icon: TrendingUp, label: 'Pitch Deck' },
    { path: '/financial-forecast', icon: BarChart3, label: 'Financial' },
    { path: '/knowledge-base', icon: BookOpen, label: 'Knowledge Base' },
    { path: '/team', icon: Users, label: 'Team' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'w-64' : 'w-20'
        } glass-effect border-r border-slate-700 transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-6 flex items-center justify-center border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-indigo-500" />
            {isOpen && <span className="gradient-text font-bold text-xl">FounderOS</span>}
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                    : 'text-slate-400 hover:bg-slate-700/50'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="text-sm font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Logout Button */}
        <button
          onClick={() => dispatch(logout())}
          className="m-4 flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 w-full transition-all"
        >
          <LogOut className="w-5 h-5" />
          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </aside>
    </>
  );
}
