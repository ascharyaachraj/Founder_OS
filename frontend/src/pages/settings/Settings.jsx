import { Settings as SettingsIcon, User, Lock, Bell, CreditCard } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <SettingsIcon className="w-8 h-8 text-gray-400" />
          <h1 className="text-3xl font-bold">Settings</h1>
        </div>
        <p className="text-slate-400">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        {/* Profile Settings */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <User className="w-6 h-6 text-blue-400" />
            <h2 className="text-2xl font-bold">Profile</h2>
          </div>
          <button className="text-indigo-400 hover:text-indigo-300">Edit Profile</button>
        </div>

        {/* Security Settings */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-purple-400" />
            <h2 className="text-2xl font-bold">Security</h2>
          </div>
          <button className="text-indigo-400 hover:text-indigo-300">Change Password</button>
        </div>

        {/* Notifications */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-amber-400" />
            <h2 className="text-2xl font-bold">Notifications</h2>
          </div>
          <button className="text-indigo-400 hover:text-indigo-300">Manage Notifications</button>
        </div>

        {/* Subscription */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-6 h-6 text-green-400" />
            <h2 className="text-2xl font-bold">Subscription</h2>
          </div>
          <p className="text-slate-400 mb-4">Current Plan: Free</p>
          <button className="text-indigo-400 hover:text-indigo-300">Upgrade to Pro</button>
        </div>
      </div>
    </div>
  );
}
