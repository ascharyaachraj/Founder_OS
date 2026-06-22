import mongoose from 'mongoose';

const marketResearchSchema = new mongoose.Schema(
  {
    startupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Startup',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    industryTrends: {
      type: String,
      default: '',
    },
    swotAnalysis: {
      strengths: [String],
      weaknesses: [String],
      opportunities: [String],
      threats: [String],
    },
    marketSize: {
      value: { type: Number, default: 0 },
      currency: { type: String, default: 'USD' },
      growthRate: { type: Number, default: 0 }, // percentage
    },
    customerPersona: [
      {
        name: String,
        age: Number,
        occupation: String,
        painPoints: [String],
        goals: [String],
        demographics: String,
      },
    ],
    competitors: [
      {
        competitorId: mongoose.Schema.Types.ObjectId,
        name: String,
        marketShare: Number,
      },
    ],
    trendingTopics: [String],
    reportUrl: {
      type: String,
      default: null,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const MarketResearch = mongoose.model('MarketResearch', marketResearchSchema);

export default MarketResearch;
