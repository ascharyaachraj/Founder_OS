import { TrendingUp, Wand2 } from 'lucide-react';

export default function PitchDeck() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-8 h-8 text-green-400" />
          <h1 className="text-3xl font-bold">Investor Pitch Deck Generator</h1>
        </div>
        <p className="text-slate-400">Create professional pitch decks for investors</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <button className="flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all mb-8">
          <Wand2 className="w-5 h-5" />
          Generate Pitch Deck
        </button>

        <div className="space-y-4 text-slate-300">
          <p>Your Pitch Deck will include 10-15 slides:</p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Cover Slide</li>
            <li>Problem & Solution</li>
            <li>Market Opportunity</li>
            <li>Product Demo</li>
            <li>Business Model</li>
            <li>Traction & Metrics</li>
            <li>Team</li>
            <li>Financials</li>
            <li>Funding Ask</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
