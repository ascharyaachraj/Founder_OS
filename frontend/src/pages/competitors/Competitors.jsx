import { Target, Wand2 } from 'lucide-react';

export default function Competitors() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <Target className="w-8 h-8 text-orange-400" />
          <h1 className="text-3xl font-bold">Competitor Intelligence</h1>
        </div>
        <p className="text-slate-400">Track and analyze your competitors</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <button className="flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all mb-8">
          <Wand2 className="w-5 h-5" />
          Add Competitor
        </button>

        <div className="space-y-4 text-slate-300">
          <p>Competitor Analysis includes:</p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Competitor Profiles</li>
            <li>Pricing Comparison</li>
            <li>Feature Analysis</li>
            <li>Market Positioning</li>
            <li>Strengths & Weaknesses</li>
            <li>Competitive Advantages</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
