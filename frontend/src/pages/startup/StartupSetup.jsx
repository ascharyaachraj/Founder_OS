import { useState } from 'react';
import { Lightbulb, MapPin, Briefcase, DollarSign, Save } from 'lucide-react';

export default function StartupSetup() {
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    description: '',
    industry: '',
    targetMarket: '',
    revenueModel: 'b2b',
    stage: 'idea',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Submit to backend
    console.log('Form submitted:', formData);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="glass-effect rounded-2xl p-8 border border-slate-700">
        <div className="flex items-center gap-3 mb-2">
          <Lightbulb className="w-8 h-8 text-indigo-400" />
          <h1 className="text-3xl font-bold">My Startup</h1>
        </div>
        <p className="text-slate-400">Tell us about your startup idea</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-effect rounded-2xl p-8 border border-slate-700 space-y-6">
        {/* Startup Name */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Startup Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g., TechVision AI"
            className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
            required
          />
        </div>

        {/* Tagline */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Tagline</label>
          <input
            type="text"
            name="tagline"
            value={formData.tagline}
            onChange={handleChange}
            placeholder="Your one-liner pitch"
            className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your startup idea in detail..."
            rows="4"
            className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
          />
        </div>

        {/* Industry & Market */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Industry</label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              placeholder="e.g., Technology, Healthcare"
              className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Target Market</label>
            <input
              type="text"
              name="targetMarket"
              value={formData.targetMarket}
              onChange={handleChange}
              placeholder="e.g., Enterprise B2B"
              className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Revenue Model & Stage */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Revenue Model</label>
            <select
              name="revenueModel"
              value={formData.revenueModel}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
            >
              <option value="b2b">B2B</option>
              <option value="b2c">B2C</option>
              <option value="saas">SaaS</option>
              <option value="marketplace">Marketplace</option>
              <option value="freemium">Freemium</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Startup Stage</label>
            <select
              name="stage"
              value={formData.stage}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg glass-effect border border-slate-600 focus:border-indigo-500 transition-all"
            >
              <option value="idea">Idea</option>
              <option value="pre-seed">Pre-Seed</option>
              <option value="seed">Seed</option>
              <option value="series-a">Series A</option>
              <option value="series-b">Series B</option>
            </select>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-gradient-primary hover:opacity-90 text-white font-semibold py-3 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Startup Details
        </button>
      </form>
    </div>
  );
}
