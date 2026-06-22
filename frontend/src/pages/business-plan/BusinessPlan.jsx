import { FileText, Wand2, Download, Copy } from 'lucide-react';

export default function BusinessPlan() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <FileText className="w-8 h-8 text-purple-400" />
          <h1 className="text-3xl font-bold">Business Plan Generator</h1>
        </div>
        <p className="text-slate-400">Generate a comprehensive business plan using AI</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <button className="flex items-center gap-2 bg-gradient-primary hover:opacity-90 text-white px-6 py-3 rounded-lg font-semibold transition-all mb-8">
          <Wand2 className="w-5 h-5" />
          Generate Business Plan
        </button>

        <div className="space-y-4 text-slate-300">
          <p>Business Plan Generator will include:</p>
          <ul className="list-disc list-inside space-y-2 text-sm">
            <li>Executive Summary</li>
            <li>Problem Statement & Solution</li>
            <li>Market Analysis (TAM/SAM/SOM)</li>
            <li>Business Model & Revenue Streams</li>
            <li>Go-To-Market Strategy</li>
            <li>Risk Analysis & Mitigation</li>
            <li>Financial Projections</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
