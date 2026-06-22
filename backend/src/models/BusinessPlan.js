import mongoose from 'mongoose';

const businessPlanSchema = new mongoose.Schema(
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
    executiveSummary: {
      type: String,
      default: '',
    },
    problemStatement: {
      type: String,
      default: '',
    },
    solution: {
      type: String,
      default: '',
    },
    marketAnalysis: {
      tam: { type: Number, default: 0 },
      sam: { type: Number, default: 0 },
      som: { type: Number, default: 0 },
      description: { type: String, default: '' },
    },
    businessModel: {
      type: String,
      default: '',
    },
    goToMarketStrategy: {
      type: String,
      default: '',
    },
    revenueStreams: [
      {
        name: String,
        description: String,
        projectedRevenue: Number,
      },
    ],
    riskAnalysis: [
      {
        risk: String,
        probability: { type: String, enum: ['low', 'medium', 'high'] },
        mitigation: String,
      },
    ],
    section: {
      type: String,
      default: 'complete',
    },
    pdfUrl: {
      type: String,
      default: null,
    },
    generatedAt: {
      type: Date,
      default: Date.now,
    },
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
    aiModel: {
      type: String,
      default: 'gpt-4',
    },
  },
  { timestamps: true }
);

const BusinessPlan = mongoose.model('BusinessPlan', businessPlanSchema);

export default BusinessPlan;
