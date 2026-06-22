import { Users, UserPlus } from 'lucide-react';

export default function TeamManagement() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <Users className="w-8 h-8 text-amber-400" />
          <h1 className="text-3xl font-bold">Team Management</h1>
        </div>
        <p className="text-slate-400">Manage your startup team and collaborate</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <button className="flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all mb-8">
          <UserPlus className="w-5 h-5" />
          Invite Team Member
        </button>

        <div className="space-y-4 text-slate-300">
          <p>Team Management features:</p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Invite team members</li>
            <li>Assign roles and permissions</li>
            <li>Task management</li>
            <li>Kanban board</li>
            <li>Team collaboration</li>
            <li>Progress tracking</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
