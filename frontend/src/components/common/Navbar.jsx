import { useSelector } from 'react-redux';
import { Menu, Bell, Settings } from 'lucide-react';

export default function Navbar({ onToggleSidebar }) {
  const { user } = useSelector((state) => state.auth);

  return (
    <nav className="glass-effect border-b border-slate-700 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-slate-400"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button className="relative p-2 hover:bg-slate-700/50 rounded-lg transition-all text-slate-400">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Settings */}
        <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-slate-400">
          <Settings className="w-5 h-5" />
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-3 pl-6 border-l border-slate-700">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"></div>
          <div className="text-sm">
            <p className="font-medium text-white">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-slate-400 capitalize">{user?.role}</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
