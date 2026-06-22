import { BarChart3, Wand2 } from 'lucide-react';

export default function MarketResearch() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="w-8 h-8 text-pink-400" />
          <h1 className="text-3xl font-bold">Market Research Engine</h1>
        </div>
        <p className="text-slate-400">AI-powered market analysis and research</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <button className="flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all mb-8">
          <Wand2 className="w-5 h-5" />
          Generate Market Research
        </button>

        <div className="space-y-4 text-slate-300">
          <p>Market Research Report will include:</p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Industry Trends & Analysis</li>
            <li>SWOT Analysis</li>
            <li>Market Size & Growth Rate</li>
            <li>Customer Personas</li>
            <li>Competitive Landscape</li>
            <li>Market Opportunities</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
