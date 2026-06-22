import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { BarChart3, TrendingUp, Zap, Target, BookOpen, Users, ArrowRight } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);

  // Sample dashboard data
  const dashboardStats = [
    { label: 'Active Startup', value: '1', icon: Zap, color: 'indigo' },
    { label: 'Business Plans', value: '2', icon: BookOpen, color: 'purple' },
    { label: 'Market Research', value: '1', icon: Target, color: 'pink' },
    { label: 'Team Members', value: '3', icon: Users, color: 'blue' },
  ];

  const chartData = [
    { month: 'Jan', revenue: 4000, expenses: 2400 },
    { month: 'Feb', revenue: 3000, expenses: 1398 },
    { month: 'Mar', revenue: 2000, expenses: 9800 },
    { month: 'Apr', revenue: 2780, expenses: 3908 },
    { month: 'May', revenue: 1890, expenses: 4800 },
    { month: 'Jun', revenue: 2390, expenses: 3800 },
  ];

  const quickActions = [
    { label: 'Create Business Plan', path: '/business-plan', icon: BookOpen },
    { label: 'Research Market', path: '/market-research', icon: BarChart3 },
    { label: 'Generate Pitch Deck', path: '/pitch-deck', icon: TrendingUp },
    { label: 'Analyze Competitors', path: '/competitors', icon: Target },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <h1 className="text-4xl font-bold mb-2">
          Welcome back, <span className="gradient-text">{user?.firstName}</span>
        </h1>
        <p className="text-slate-400">Your AI Co-Founder is ready to help you build</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dashboardStats.map((stat, idx) => {
          const Icon = stat.icon;
          const colorClasses = {
            indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
            purple: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
            pink: 'bg-pink-500/10 text-pink-400 border-pink-500/30',
            blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
          };

          return (
            <div key={idx} className="glass-effect rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all">
              <div className={`w-12 h-12 rounded-lg ${colorClasses[stat.color]} flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <Link
                key={idx}
                to={action.path}
                className="group glass-effect rounded-xl p-6 border border-slate-700 hover:border-indigo-500/50 transition-all hover:bg-indigo-500/5"
              >
                <Icon className="w-8 h-8 mb-3 text-indigo-400 group-hover:scale-110 transition-transform" />
                <p className="font-semibold text-white group-hover:text-indigo-300">{action.label}</p>
                <ArrowRight className="w-4 h-4 mt-2 text-slate-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <h3 className="text-xl font-bold mb-6">Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1' }} />
              <Line type="monotone" dataKey="expenses" stroke="#ec4899" strokeWidth={2} dot={{ fill: '#ec4899' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="glass-effect rounded-2xl p-8 border border-slate-700">
          <h3 className="text-xl font-bold mb-6">Monthly Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }}
                labelStyle={{ color: '#f1f5f9' }}
              />
              <Legend />
              <Bar dataKey="revenue" fill="#6366f1" />
              <Bar dataKey="expenses" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
