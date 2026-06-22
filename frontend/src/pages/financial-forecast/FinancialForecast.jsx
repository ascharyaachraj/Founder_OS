import { BarChart3, Wand2 } from 'lucide-react';

export default function FinancialForecast() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="w-8 h-8 text-blue-400" />
          <h1 className="text-3xl font-bold">Financial Forecasting Engine</h1>
        </div>
        <p className="text-slate-400">Project your startup's financial future</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <button className="flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all mb-8">
          <Wand2 className="w-5 h-5" />
          Generate Financial Forecast
        </button>

        <div className="space-y-4 text-slate-300">
          <p>Financial Forecast includes:</p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Revenue Projections</li>
            <li>Expense Forecasting</li>
            <li>Profit/Loss Analysis</li>
            <li>Cash Flow Projections</li>
            <li>Break-even Analysis</li>
            <li>Runway Calculator</li>
            <li>Funding Requirements</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
